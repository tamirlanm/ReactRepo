import { useContext, useState } from "react";
import { Link, Navigate } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { getAuthErrorMessage, login, signup } from "../services/authService";

export default function AuthForm({ mode }) {
  const isSignup = mode === "signup";
  const { user, loading } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (isSignup && password !== confirmation) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      if (isSignup) {
        await signup(email, password);
      } else {
        await login(email, password);
      }
    } catch (err) {
      setError(getAuthErrorMessage(err.code));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <output>Checking your session...</output>;
  if (user) return <Navigate to="/profile" replace />;

  return (
    <>
      <h1>{isSignup ? "Create an account" : "Log in"}</h1>

      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          <span>Email</span>
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>

        <label>
          <span>Password</span>
          <input
            type="password"
            autoComplete={isSignup ? "new-password" : "current-password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={isSignup ? 8 : undefined}
            aria-describedby={isSignup ? "password-hint" : undefined}
            required
          />
        </label>

        {isSignup && (
          <>
            <small id="password-hint">
              Use at least 8 characters, one number, and one special character.
            </small>

            <label>
              <span>Confirm password</span>
              <input
                type="password"
                autoComplete="new-password"
                value={confirmation}
                onChange={(event) => setConfirmation(event.target.value)}
                required
              />
            </label>
          </>
        )}

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={submitting}>
          {isSignup ? "Create account" : "Log in"}
        </button>

        {submitting && <output>Please wait...</output>}
      </form>

      <p>
        {isSignup ? (
          <Link to="/login">Already have an account? Log in</Link>
        ) : (
          <Link to="/signup">Create an account</Link>
        )}
      </p>
    </>
  );
}