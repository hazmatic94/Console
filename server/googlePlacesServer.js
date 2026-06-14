import http from "node:http";
import { existsSync, readFileSync } from "node:fs";

loadDotEnv();

const port = Number(process.env.API_PORT || 8787);
const apiKey = process.env.GOOGLE_PLACES_API_KEY;
const placesUrl = "https://places.googleapis.com/v1/places:searchText";

const fieldMask = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.nationalPhoneNumber",
  "places.websiteUri",
  "places.googleMapsUri",
  "places.rating",
  "places.userRatingCount",
  "places.businessStatus",
  "places.types",
].join(",");

function sendJson(response, status, payload) {
  response.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  });
  response.end(JSON.stringify(payload));
}

function loadDotEnv() {
  if (!existsSync(".env")) return;

  const lines = readFileSync(".env", "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
    const [key, ...valueParts] = trimmed.split("=");
    if (!process.env[key]) process.env[key] = valueParts.join("=").replace(/^"|"$/g, "");
  }
}

function buildTextQuery({ location, category }) {
  const normalizedCategory = category && category !== "All categories" ? category : "local businesses";
  return `${normalizedCategory} in ${location || "Brisbane"}`;
}

function normalizePlace(place) {
  const name = place.displayName?.text || "Unknown business";
  const address = place.formattedAddress || "Unknown area";
  const phone = place.nationalPhoneNumber || "unknown";
  const website = place.websiteUri || "unknown";
  const reviewCount = typeof place.userRatingCount === "number" ? String(place.userRatingCount) : "unknown";
  const missing = [];

  if (!place.websiteUri) missing.push("Website unknown");
  missing.push("Instagram unknown", "Facebook unknown", "Email unknown");
  if (typeof place.userRatingCount === "number" && place.userRatingCount < 15) missing.push("Low review count");

  const knownFields = [
    place.displayName?.text,
    place.formattedAddress,
    place.nationalPhoneNumber,
    place.websiteUri,
    place.googleMapsUri,
    place.userRatingCount,
  ].filter(Boolean).length;

  return {
    id: place.id,
    name,
    area: address,
    category: place.types?.[0] || "Google Places",
    phone: { value: phone, status: phone === "unknown" ? "unknown" : "verified", source: "Google Places" },
    website: {
      value: website === "unknown" ? "unknown" : "present",
      status: website === "unknown" ? "unknown" : "verified",
      source: "Google Places",
    },
    instagram: { value: "unknown", status: "unknown", source: "Not checked" },
    facebook: { value: "unknown", status: "unknown", source: "Not checked" },
    google: { value: place.googleMapsUri ? "present" : "unknown", status: place.googleMapsUri ? "verified" : "unknown", source: "Google Places" },
    reviews: { value: reviewCount, status: reviewCount === "unknown" ? "unknown" : "verified", source: "Google Places" },
    confidence: Math.min(92, 38 + knownFields * 9),
    lastChecked: new Date().toISOString(),
    source: "Google Places",
    missing,
    angle: !place.websiteUri
      ? "Google has no website URL for this business. Verify manually before outreach."
      : "Google profile found. Check website and social presence before outreach.",
    saved: false,
    contacted: false,
    qualified: false,
    tags: place.websiteUri ? ["google place"] : ["website unknown"],
    notes: "",
  };
}

async function handleSearch(request, response) {
  if (!apiKey) {
    sendJson(response, 501, {
      error: "Google Places is not configured.",
      setup: "Add GOOGLE_PLACES_API_KEY to your environment or .env file, then restart the app.",
    });
    return;
  }

  let body = "";
  request.on("data", (chunk) => {
    body += chunk;
  });

  request.on("end", async () => {
    try {
      const payload = body ? JSON.parse(body) : {};
      const googleResponse = await fetch(placesUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": fieldMask,
        },
        body: JSON.stringify({
          textQuery: buildTextQuery(payload),
          maxResultCount: 12,
          languageCode: "en",
          regionCode: "AU",
        }),
      });

      const googlePayload = await googleResponse.json();

      if (!googleResponse.ok) {
        sendJson(response, googleResponse.status, {
          error: googlePayload.error?.message || "Google Places request failed.",
          details: googlePayload.error || googlePayload,
        });
        return;
      }

      sendJson(response, 200, {
        source: "Google Places",
        places: (googlePayload.places || []).map(normalizePlace),
      });
    } catch (error) {
      sendJson(response, 500, { error: error.message || "Unexpected Google Places server error." });
    }
  });
}

const server = http.createServer((request, response) => {
  if (request.method === "OPTIONS") {
    sendJson(response, 204, {});
    return;
  }

  if (request.method === "POST" && request.url === "/api/google-places/search") {
    handleSearch(request, response);
    return;
  }

  sendJson(response, 404, { error: "Not found" });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Google Places proxy listening at http://127.0.0.1:${port}`);
});
