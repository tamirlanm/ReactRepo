import { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { subscribeToWardrobe } from "../services/wardrobeService";
import { useLayeringLab } from "../hooks/useLayeringLab";
import RecipeResult from "../components/RecipeResult";

export default function LayeringLabPage() {
  const { user } = useContext(AuthContext);
  return <UserLab key={user.uid} userId={user.uid} />;
}

function UserLab({ userId }) {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [firstId, setFirstId] = useState("");
  const [secondId, setSecondId] = useState("");
  const [season, setSeason] = useState("autumn");
  const [occasion, setOccasion] = useState("office");

  const lab = useLayeringLab(userId);

  useEffect(() => {
    return subscribeToWardrobe(
      userId,
      (items) => {
        setEntries(items);
        setLoading(false);
      },
      () => {
        setLoadError("Could not load your wardrobe.");
        setLoading(false);
      }
    );
  }, [userId]);

  const first = entries.find((entry) => entry.id === firstId);
  const secondOptions = entries.filter(
    (entry) => entry.fragranceId !== first?.fragranceId
  );
  const second = secondOptions.find((entry) => entry.id === secondId);
  const distinctCount = new Set(entries.map((entry) => entry.fragranceId)).size;

  function handleCompare(event) {
    event.preventDefault();
    void lab.compare(first, second, season, occasion);
  }

  if (loading) return <output>Loading wardrobe...</output>;
  if (loadError) return <p role="alert">{loadError}</p>;

  return (
    <>
      <h1>Layering Lab</h1>
      <p><Link to="/recipes">View saved recipes</Link></p>

      {distinctCount < 2 ? (
        <p>
          <span>Add two different fragrances to your wardrobe to compare them. </span>
          <Link to="/fragrances">Browse catalog</Link>
        </p>
      ) : (
        <form className="auth-form" onSubmit={handleCompare}>
          <fieldset disabled={lab.busy} className="lab-fields">
            <legend>Choose a combination</legend>

            <label>
              <span>First fragrance</span>
              <select
                value={first?.id ?? ""}
                onChange={(event) => {
                  setFirstId(event.target.value);
                  setSecondId("");
                  lab.clearPreview();
                }}
                required
              >
                <option value="">Select a fragrance</option>
                {entries.map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.name} ({entry.format})
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Second fragrance</span>
              <select
                value={second?.id ?? ""}
                disabled={!first}
                onChange={(event) => {
                  setSecondId(event.target.value);
                  lab.clearPreview();
                }}
                required
              >
                <option value="">Select a fragrance</option>
                {secondOptions.map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.name} ({entry.format})
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Season</span>
              <select
                value={season}
                onChange={(event) => {
                  setSeason(event.target.value);
                  lab.clearPreview();
                }}
              >
                {["spring", "summer", "autumn", "winter"].map((value) => (
                  <option key={value} value={value}>{value}</option>
                ))}
              </select>
            </label>

            <label>
              <span>Occasion</span>
              <select
                value={occasion}
                onChange={(event) => {
                  setOccasion(event.target.value);
                  lab.clearPreview();
                }}
              >
                {["office", "casual", "evening"].map((value) => (
                  <option key={value} value={value}>{value}</option>
                ))}
              </select>
            </label>

            <button type="submit" disabled={!first || !second}>
              Compare fragrances
            </button>
          </fieldset>
        </form>
      )}

      {lab.error && <p role="alert">{lab.error}</p>}
      {lab.busy && <output>Working...</output>}

      {lab.preview && first && second && (
        <section>
          <h2>{lab.preview.firstName} + {lab.preview.secondName}</h2>
          <RecipeResult recipe={lab.preview} />

          {lab.saved ? (
            <output>Recipe saved.</output>
          ) : (
            <button
              type="button"
              disabled={lab.busy}
              onClick={() => void lab.save()}
            >
              Save recipe
            </button>
          )}
        </section>
      )}
    </>
  );
}