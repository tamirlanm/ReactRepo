import { useEffect, useState } from "react";
import { fetchFragranceData } from "../services/fragranceService";

export function useFragrances(path) {
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      let source = "network";

      try {
        const data = await fetchFragranceData(
          path,
          controller.signal,
          (value) => {
            source = value;
          }
        );

        if (!controller.signal.aborted) {
          setResult({
            path,
            attempt,
            data,
            cached: source === "cache",
            error: null,
          });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setResult({
            path,
            attempt,
            data: null,
            cached: false,
            error,
          });
        }
      }
    }

    void load();

    return () => controller.abort();
  }, [path, attempt]);

  const current = result?.path === path && result.attempt === attempt;

  return {
    loading: !current,
    data: current ? result.data : null,
    error: current ? result.error : null,
    cached: current ? result.cached : false,
    retry: () => setAttempt((value) => value + 1),
  };
}