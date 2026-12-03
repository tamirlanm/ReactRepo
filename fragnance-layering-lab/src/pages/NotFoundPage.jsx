import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <>
      <h1>Page not found</h1>
      <p>We couldn't find this page.</p>
      <Link to="/">Return home</Link>
    </>
  );
}