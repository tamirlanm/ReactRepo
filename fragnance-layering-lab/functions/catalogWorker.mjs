import catalog from "./catalog.js";
import catalogData from "./data/buildCatalog.js";

const fragrances = catalogData.buildCatalog();
const filters = catalog.getCatalogFilters(fragrances);

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  });
}

export default {
  fetch(request) {
    if (request.method !== "GET") {
      return json({ error: "Method not allowed." }, 405);
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, "");

    if (path === "/catalog-filters") {
      return json(filters);
    }

    if (path === "/fragrances") {
      const query = Object.fromEntries(url.searchParams);
      const page = Number(query.page ?? 1);
      const pageSize = Number(query.pageSize ?? 12);

      if (!Number.isSafeInteger(page) || page < 1) {
        return json({ error: "Page must be a positive integer." }, 400);
      }

      if (!Number.isSafeInteger(pageSize) || pageSize < 1 || pageSize > 50) {
        return json({ error: "Page size must be between 1 and 50." }, 400);
      }

      return json(catalog.getCatalogPage(fragrances, query));
    }

    const match = path.match(/^\/fragrances\/([^/]+)$/);

    if (match) {
      const fragrance = fragrances.find((item) => item.id === match[1]);

      if (fragrance) return json(fragrance);
      return json({ error: "Fragrance not found." }, 404);
    }

    return json({ error: "Endpoint not found." }, 404);
  },
};