import { useState } from "react";
import { fetchFragranceData } from "../services/fragranceService";
import { compareFragrances } from "../services/layeringService";
import { saveRecipe } from "../services/recipeService";

export function useLayeringLab(userId) {
  const [preview, setPreview] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  function clearPreview() {
    setPreview(null);
    setError("");
    setSaved(false);
  }

  async function compare(firstEntry, secondEntry, season, occasion) {
    clearPreview();

    if (!firstEntry || !secondEntry) {
      setError("Select two fragrances from your wardrobe.");
      return;
    }

    if (firstEntry.fragranceId === secondEntry.fragranceId) {
      setError("Select two different fragrances.");
      return;
    }

    setBusy(true);

    try {
      const [first, second] = await Promise.all([
        fetchFragranceData(`fragrances/${encodeURIComponent(firstEntry.fragranceId)}`),
        fetchFragranceData(`fragrances/${encodeURIComponent(secondEntry.fragranceId)}`),
      ]);

      const result = compareFragrances(first, second, season, occasion);

      setPreview({
        firstEntryId: firstEntry.id,
        secondEntryId: secondEntry.id,
        firstFragranceId: first.id,
        secondFragranceId: second.id,
        firstName: first.name,
        secondName: second.name,
        season,
        occasion,
        ...result,
      });
    } catch (err) {
      setError(err.message || "Could not load the selected fragrances.");
    } finally {
      setBusy(false);
    }
  }

  async function save() {
    if (!preview || busy || saved) return;

    setBusy(true);
    setError("");

    try {
      await saveRecipe(userId, preview);
      setSaved(true);
    } catch {
      setError("Could not save the recipe. Check your connection and wardrobe entries.");
    } finally {
      setBusy(false);
    }
  }

  return { preview, busy, error, saved, clearPreview, compare, save };
}