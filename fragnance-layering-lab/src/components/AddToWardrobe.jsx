import { useContext, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { addWardrobeEntry } from "../services/wardrobeService";
import WardrobeForm from "./WardrobeForm";

export default function AddToWardrobe({ fragrance }) {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <output>Checking your session...</output>;
  }

  if (!user) {
    return <Link to="/login">Log in to add this fragrance</Link>;
  }

  return (
    <AddFragranceForm
      key={`${user.uid}-${fragrance.id}`}
      userId={user.uid}
      fragrance={fragrance}
    />
  );
}

function AddFragranceForm({ userId, fragrance }) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  async function handleSave(values) {
    setSaving(true);
    setError("");

    try {
      await addWardrobeEntry(userId, {
        fragranceId: fragrance.id,
        name: fragrance.name,
        format: values.format,
        comment: values.comment,
      });

      setSaved(true);
    } catch {
      setError("Could not add this fragrance. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (saved) {
    return (
      <section>
        <output>{fragrance.name} added to your wardrobe.</output>
        <p><Link to="/wardrobe">View my wardrobe</Link></p>
        <button type="button" onClick={() => setSaved(false)}>
          Add another bottle or sample
        </button>
      </section>
    );
  }

  return (
    <section>
      <WardrobeForm
        fragranceName={fragrance.name}
        onSave={handleSave}
        busy={saving}
      />

      {error && <p role="alert">{error}</p>}
    </section>
  );
}