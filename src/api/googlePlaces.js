export async function searchGooglePlaces({ location, category }) {
  const response = await fetch("/api/google-places/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ location, category }),
  });

  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.setup || payload.error || "Google Places search failed.");
  }

  return payload.places || [];
}
