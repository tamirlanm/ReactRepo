import { Link } from "react-router";

export default function HomePage() {
  return (
    <section className="home-hero">
      <div className="home-hero__intro">
        <h1>Fragrance<br />Layering Lab</h1>
        <p>
          Discover fragrances by their notes, build a personal wardrobe,
          and find two scents that work together.
        </p>
        <Link className="button" to="/fragrances">
          Explore the catalog
        </Link>
      </div>

      <aside className="home-hero__guide" aria-labelledby="layering-guide">
        <h2 id="layering-guide">Build a layering recipe</h2>
        <ol>
          <li>Browse the catalog and compare fragrance notes.</li>
          <li>Add scents you own to your wardrobe.</li>
          <li>Pair two scents in the Lab and save the recipe.</li>
        </ol>
      </aside>
    </section>
  );
}