import { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import WardrobeForm from "../components/WardrobeForm";
import { AuthContext } from "../context/AuthContext";
import {
  deleteWardrobeEntry,
  subscribeToWardrobe,
  updateWardrobeEntry,
} from "../services/wardrobeService";

export default function WardrobePage() {
  const { user } = useContext(AuthContext);

  return <UserWardrobe key={user.uid} userId={user.uid} />;
}

function UserWardrobe({ userId }) {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [editingEntry, setEditingEntry] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    return subscribeToWardrobe(
      userId,
      (items) => {
        setEntries(items);
        setLoading(false);
      },
      () => {
        setLoadError("Could not load your wardrobe. Check your connection and Firestore rules.");
        setLoading(false);
      }
    );
  }, [userId]);

  async function handleSave(values) {
    if (!editingEntry) return;

    setBusy(true);
    setActionError("");
    setMessage("");

    try {
      await updateWardrobeEntry(userId, editingEntry.id, values);
      setEditingEntry(null);
      setMessage("Changes saved.");
    } catch {
      setActionError("Could not update this entry. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(entry) {
    setBusy(true);
    setActionError("");
    setMessage("");

    try {
      await deleteWardrobeEntry(userId, entry.id);
      if (editingEntry?.id === entry.id) {
        setEditingEntry(null);
      }
      setMessage(`${entry.name} removed from your wardrobe.`);
    } catch {
      setActionError("Could not delete this entry. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <output>Loading wardrobe...</output>;
  if (loadError) return <p role="alert">{loadError}</p>;

  return (
    <>
      <h1>My wardrobe</h1>

      <p>
  <Link to="/fragrances">Browse fragrances to add</Link>
</p>

{editingEntry && (
  <WardrobeForm
    key={editingEntry.id}
    entry={editingEntry}
    onSave={handleSave}
    onCancel={() => setEditingEntry(null)}
    busy={busy}
  />
)}

      <output>{message}</output>
      {actionError && <p role="alert">{actionError}</p>}

      <h2>My fragrances</h2>

      {entries.length === 0 && <p>Your wardrobe is empty.</p>}

      <ul>
        {entries.map((entry) => (
          <li key={entry.id}>
            <h3>
              <Link to={`/fragrances/${entry.fragranceId}`}>{entry.name}</Link>
            </h3>
            <p>Format: {entry.format}</p>
            {entry.comment && <p>{entry.comment}</p>}

            <button
              type="button"
              onClick={() => {
                setEditingEntry(entry);
                setMessage("");
                setActionError("");
              }}
              disabled={busy}
            >
              Edit
            </button>

            <button
              type="button"
              onClick={() => handleDelete(entry)}
              disabled={busy}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}