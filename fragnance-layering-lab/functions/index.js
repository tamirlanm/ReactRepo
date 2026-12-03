const { onRequest } = require("firebase-functions/v2/https");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { getCatalogPage } = require("./catalog");
const { getCatalogPage, getCatalogFilters } = require("./catalog");


initializeApp();

const db = getFirestore();

exports.api = onRequest({ cors: true }, async (request, response) => {
  if (request.method !== "GET") {
    response.set("Allow", "GET");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const parts = request.path.split("/").filter(Boolean);
  const [resource, id] = parts;

  const isFiltersRequest = resource === "catalog-filters" && parts.length === 1;
  const isFragranceRequest = resource === "fragrances" && parts.length <= 2;

  if (!isFiltersRequest && !isFragranceRequest) {
    return response.status(404).json({ error: "Endpoint not found." });
  }

  try {
    const collection = db.collection("fragrances");

    if (id) {
      const document = await collection.doc(id).get();

      if (!document.exists) {
        return response.status(404).json({ error: "Fragrance not found." });
      }

      return response.json({ id: document.id, ...document.data() });
    }

    const page = Number(request.query.page ?? 1);
    const pageSize = Number(request.query.pageSize ?? 12);

    if (!Number.isSafeInteger(page) || page < 1) {
      return response.status(400).json({ error: "Page must be a positive integer." });
    }

    if (!Number.isSafeInteger(pageSize) || pageSize < 1 || pageSize > 50) {
      return response.status(400).json({ error: "Page size must be between 1 and 50." });
    }

    const snapshot = await collection.get();
    const fragrances = snapshot.docs.map((document) => ({
      id: document.id,
      ...document.data(),
    }));
    if (isFiltersRequest) {
      return response.json(getCatalogFilters(fragrances));
    }
    return response.json(getCatalogPage(fragrances, request.query));
  } catch (error) {
    console.error("Catalog request failed:", error);
    return response.status(500).json({ error: "Could not load the catalog." });
  }
});