export const statusColor = {
  sample: "gray",
  verified: "green",
  inferred: "gray",
  missing: "gray",
  unknown: "gray",
};

export function presenceLabel(field) {
  if (field.value === "present") return "Present";
  if (field.value === "missing") return "Missing";
  if (field.value === "unknown") return "Unknown";
  return field.value;
}

export function getVisibleResults({ businesses, category, filters, queryRan }) {
  if (!queryRan) return [];

  return businesses.filter((business) => {
    const categoryMatch = category === "All categories" || business.category === category;
    const websiteMatch = !filters.missingWebsite || business.website.value !== "present";
    const socialsMatch =
      !filters.missingSocials ||
      business.instagram.value !== "present" ||
      business.facebook.value !== "present";
    const reviewsMatch = !filters.lowReviews || Number(business.reviews.value) < 15;

    return categoryMatch && websiteMatch && socialsMatch && reviewsMatch;
  });
}

export function exportLeadsCsv(rows) {
  const headers = [
    "name",
    "area",
    "category",
    "phone",
    "website_status",
    "social_status",
    "google_status",
    "confidence",
    "source",
    "last_checked",
    "tags",
    "contacted",
    "qualified",
    "notes",
  ];

  const csvRows = rows.map((business) =>
    [
      business.name,
      business.area,
      business.category,
      business.phone.value,
      business.website.value,
      `${business.instagram.value}/${business.facebook.value}`,
      business.google.value,
      business.confidence,
      business.source,
      business.lastChecked,
      business.tags.join("; "),
      business.contacted ? "yes" : "no",
      business.qualified ? "yes" : "no",
      business.notes,
    ]
      .map((value) => `"${String(value).replaceAll('"', '""')}"`)
      .join(","),
  );

  const blob = new Blob([[headers.join(","), ...csvRows].join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "local-intel-leads.csv";
  link.click();
  URL.revokeObjectURL(url);
}
