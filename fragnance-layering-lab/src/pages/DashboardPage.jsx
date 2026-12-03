import { useContext, useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { getDashboardStats } from "../services/dashboardService";
import { subscribeToRecipes } from "../services/recipeService";
import { subscribeToWardrobe } from "../services/wardrobeService";

const formats = ["bottle", "sample", "decant"];
const seasons = ["spring", "summer", "autumn", "winter"];

export default function DashboardPage() {
  const { user } = useContext(AuthContext);

  return <UserDashboard key={user.uid} userId={user.uid} />;
}

function UserDashboard({ userId }) {
  const [wardrobe, setWardrobe] = useState(null);
  const [recipes, setRecipes] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const stopWardrobe = subscribeToWardrobe(
      userId,
      setWardrobe,
      () => setError("Could not load your wardrobe.")
    );

    const stopRecipes = subscribeToRecipes(
      userId,
      setRecipes,
      () => setError("Could not load your recipes.")
    );

    return () => {
      stopWardrobe();
      stopRecipes();
    };
  }, [userId]);

  const stats = useMemo(() => {
    if (wardrobe === null || recipes === null) return null;
    return getDashboardStats(wardrobe, recipes);
  }, [wardrobe, recipes]);

  if (error) return <p role="alert">{error}</p>;
  if (!stats) return <output>Loading dashboard...</output>;

  return (
    <>
      <h1>My dashboard</h1>

      <dl className="dashboard-stats">
        <div>
          <dt>Wardrobe entries</dt>
          <dd>{stats.wardrobeCount}</dd>
        </div>
        <div>
          <dt>Unique fragrances</dt>
          <dd>{stats.uniqueFragranceCount}</dd>
        </div>
        <div>
          <dt>Saved recipes</dt>
          <dd>{stats.recipeCount}</dd>
        </div>
        <div>
          <dt>Most frequent occasion</dt>
          <dd>{stats.topOccasions}</dd>
        </div>
      </dl>

      <section>
        <h2>Wardrobe by format</h2>
        <ul>
          {formats.map((format) => (
            <li key={format}>
              {format} ({stats.formats[format] ?? 0})
            </li>
          ))}
        </ul>
        <Link to="/wardrobe">Open wardrobe</Link>
      </section>

      <section>
        <h2>Recipes by season</h2>
        <ul>
          {seasons.map((season) => (
            <li key={season}>
              <Link to={`/recipes?season=${season}`}>
                {season} ({stats.seasons[season] ?? 0})
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}