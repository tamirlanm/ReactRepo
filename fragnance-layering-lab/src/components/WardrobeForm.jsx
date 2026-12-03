import { useState } from "react";

export default function WardrobeForm({ entry, fragranceName, onSave, onCancel, busy }) {
  const [format, setFormat] = useState(entry?.format ?? "bottle");
  const [comment, setComment] = useState(entry?.comment ?? "");

  function handleSubmit(event) {
    event.preventDefault();
    void onSave({ format, comment: comment.trim() });
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>{entry ? `Edit ${entry.name}` : `Add ${fragranceName} to wardrobe`}</h2>

      <label>
        <span>Format</span>
        <select
          value={format}
          onChange={(event) => setFormat(event.target.value)}
          disabled={busy}
        >
          <option value="bottle">Bottle</option>
          <option value="sample">Sample</option>
          <option value="decant">Decant</option>
        </select>
      </label>

      <label>
        <span>Personal comment (optional)</span>
        <textarea
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          maxLength={300}
          rows={3}
          disabled={busy}
        />
      </label>

      <button type="submit" disabled={busy}>
        {entry ? "Save changes" : "Add to wardrobe"}
      </button>

      {entry && (
        <button type="button" onClick={onCancel} disabled={busy}>
          Cancel editing
        </button>
      )}
    </form>
  );
}