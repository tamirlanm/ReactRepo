const apiUrl = import.meta.env.VITE_CATALOG_API_URL;

export async function fetchFragranceData(path, signal, onSource) {
  if (!apiUrl) {
    throw new Error("Catalog API URL is missing.");
  }

  const response = await fetch(`${apiUrl}/${path}`, { signal });
  const source = response.headers.get("X-Catalog-Source");

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const error = new Error(body.error || "Could not load the catalog.");

    error.status = response.status;
    error.offlineMiss = source === "offline-miss";

    throw error;
  }

  onSource?.(source === "cache" ? "cache" : "network");

  return response.json();
}