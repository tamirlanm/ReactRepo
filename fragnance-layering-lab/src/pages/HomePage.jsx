import { Link } from "react-router";

export default function HomePage() {
  return (
    <>
      <h1>Fragrance Layering Lab</h1>
      <p>
        Explore fragrance notes and discover combinations for your wardrobe.
      </p>
      <Link className="button" to="/fragrances">Explore fragrances</Link>
    </>
  );
}