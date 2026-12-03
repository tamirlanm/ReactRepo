import { Link, useSearchParams } from "react-router";
import { useDebounce } from "../hooks/useDebounce";
import { useFragrances } from "../hooks/useFragrances";
import OfflinePage from "./OfflinePage";

export default function FragrancesPage() {
  const [params, setParams] = useSearchParams();
  const query = params.toString();
  const debouncedQuery = useDebounce(query);
  const path = debouncedQuery ? `fragrances?${debouncedQuery}` : "fragrances";
  const { data, loading, error, retry, cached } = useFragrances(path);
  const {
  data: filters,
  error: filtersError,
  retry: retryFilters,
} = useFragrances("catalog-filters");

  function updateParam(key, value) {
    const next = new URLSearchParams(params);

    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }

    if (key !== "page") {
      next.delete("page");
    }

    setParams(next, { replace: key === "q" });
  }

     const waiting = loading || query !== debouncedQuery;

  if (!waiting && error?.offlineMiss) {
    return <OfflinePage onRetry={retry} />;
  }

  return (
    <>
      <h1>Fragrance catalog</h1>

      <div className="catalog-controls">
        <label>
          <span>Search by name or brand</span>
          <input
            type="search"
            value={params.get("q") ?? ""}
            onChange={(event) => updateParam("q", event.target.value)}
          />
        </label>

        {filters?.map((filter) => (
          <label key={filter.key}>
            <span>{filter.label}</span>
            <select
              value={params.get(filter.key) ?? ""}
              onChange={(event) => updateParam(filter.key, event.target.value)}
            >
              <option value="">All</option>
              {filter.options.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </label>
        ))}

        <label>
          <span>Sort by</span>
          <select
            value={params.get("sort") ?? "name"}
            onChange={(event) => updateParam("sort", event.target.value)}
          >
            <option value="name">Name A–Z</option>
            <option value="year-desc">Newest first</option>
          </select>
        </label>

        <label>
          <span>Items per page</span>
          <select
            value={params.get("pageSize") ?? "12"}
            onChange={(event) => updateParam("pageSize", event.target.value)}
          >
            {[1, 6, 12, 24].map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </label>

        <button type="button" onClick={() => setParams({})}>
          Reset filters
        </button>
      </div>

      {filtersError && (
  <div>
    <p role="alert">Could not load the filter options.</p>
    <button type="button" onClick={retryFilters}>Retry filters</button>
  </div>
)}

      {waiting && <output>Loading fragrances...</output>}

      {!waiting && error && (
        <div>
          <p role="alert">{error.message}</p>
          <button type="button" onClick={retry}>Retry</button>
        </div>
      )}

      {!waiting && data && (
        <>
        {cached && <output>Showing saved catalog results.</output>}
        <p>Fragrances found: {data.total}</p>

          {data.items.length === 0 && <p>No fragrances match your filters.</p>}

          <ul className="fragrance-grid">
            {data.items.map((item) => (
              <li key={item.id}>
                                <div className="scent-art" data-family={item.family} aria-hidden="true">
                  <span />
                </div>
                <h2>
                  <Link
                    to={`/fragrances/${encodeURIComponent(item.id)}`}
                    state={{ catalogSearch: query }}
                  >
                    {item.name}
                  </Link>
                </h2>
                <p>{item.brand} · {item.family} · {item.concentration}</p>
              </li>
            ))}
          </ul>

          {data.totalPages > 1 && (
            <nav aria-label="Catalog pages">
              <button
                type="button"
                disabled={data.page <= 1}
                onClick={() => updateParam("page", String(data.page - 1))}
              >
                Previous
              </button>
              <span>Page {data.page} of {data.totalPages}</span>
              <button
                type="button"
                disabled={data.page >= data.totalPages}
                onClick={() => updateParam("page", String(data.page + 1))}
              >
                Next
              </button>
            </nav>
          )}
        </>
      )}
    </>
  );
}