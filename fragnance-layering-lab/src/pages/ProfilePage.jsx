import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { logout } from "../services/authService";
import LatestRecipe from "../components/LatestRecipe";

export default function ProfilePage() {
  const { user } = useContext(AuthContext);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleLogout() {
    setError("");
    setSubmitting(true);

    try {
      await logout();
    } catch {
      setError("Could not log out. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <>
      <h1>My profile</h1>
      <p>Signed in as <strong>{user.email}</strong></p>
      <LatestRecipe key={user.uid} userId={user.uid} />
      <button type="button" onClick={handleLogout} disabled={submitting}>
        Log out
      </button>

      {error && <p role="alert">{error}</p>}
    </>
  );
}