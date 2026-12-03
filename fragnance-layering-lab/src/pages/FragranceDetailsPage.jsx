import { Link, useLocation, useParams } from "react-router";
import { useFragrances } from "../hooks/useFragrances";

import NotFoundPage from "./NotFoundPage";
import OfflinePage from "./OfflinePage";
import AddToWardrobe from "../components/AddToWardrobe";
import OfflinePage from "./pages/OfflinePage";

export default function FragranceDetailsPage() {
  const { fragranceId } = useParams();
  const location = useLocation();
  const path = `fragrances/${encodeURIComponent(fragranceId)}`;

  if (loading) return <output>Loading fragrance...</output>;
    const { data, loading, error, retry, cached } = useFragrances(path);

  if (loading) return <output>Loading fragrance...</output>;
  if (error?.offlineMiss) return <OfflinePage onRetry={retry} />;
  if (error?.status === 404) return <NotFoundPage />;
  if (error?.status === 404) return <NotFoundPage />;

  if (error) {
    return (
      <>
        <p role="alert">{error.message}</p>
        <button type="button" onClick={retry}>Retry</button>
      </>
    );
  }

  const catalogSearch = location.state?.catalogSearch ?? "";
  const backTo = catalogSearch ? `/fragrances?${catalogSearch}` : "/fragrances";

  const details = [
    ["Brand", data.brand],
    ["Family", data.family],
    ["Concentration", data.concentration],
    ["Release year", data.year],
    ["Intensity", `${data.intensity} / 5`],
    ["Longevity", `${data.longevityHours} hours`],
    ["Seasons", data.seasons.join(", ")],
    ["Occasions", data.occasions.join(", ")],
    ["Top notes", data.topNotes.join(", ")],
    ["Heart notes", data.heartNotes.join(", ")],
    ["Base notes", data.baseNotes.join(", ")],
  ];

  return (
    <>
      <Link to={backTo}>← Back to catalog</Link>
      <h1>{data.name}</h1>
        {cached && <output>Showing a saved copy of this fragrance.</output>}
      <dl className="fragrance-details">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <AddToWardrobe fragrance={data} />
    </>
    
  );
}