import { useEffect, useState } from "react";
import { useRegisterSW } from "virtual:pwa-register/react";

export default function PwaStatus() {
  const [online, setOnline] = useState(navigator.onLine);
  const { needRefresh: [updateReady], updateServiceWorker } = useRegisterSW();

  useEffect(() => {
    function refresh() {
      setOnline(navigator.onLine);
    }

    window.addEventListener("online", refresh);
    window.addEventListener("offline", refresh);

    return () => {
      window.removeEventListener("online", refresh);
      window.removeEventListener("offline", refresh);
    };
  }, []);

  return (
    <aside aria-label="App status">
      <output>{online ? "Online" : "Offline"}</output>
      {updateReady && (
        <button type="button" onClick={() => void updateServiceWorker(true)}>
          Update application
        </button>
      )}
    </aside>
  );
}
