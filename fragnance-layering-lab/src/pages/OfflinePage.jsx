import { Link } from "react-router";

export default function OfflinePage({ onRetry }) {
  function handleRetry() {
    if (onRetry) {
      onRetry();
    } else {
      window.location.assign(`${import.meta.env.BASE_URL}#/fragrances`);
    }
  }

  return (
    <section>
      <h1>Page unavailable offline</h1>
      <p>This page has not been saved on this device. Reconnect and try again.</p>
      <button type="button" onClick={handleRetry}>Retry connection</button>
      <p><Link to="/fragrances">Open catalog</Link></p>
    </section>
  );
}