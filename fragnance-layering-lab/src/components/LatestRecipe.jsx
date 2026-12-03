import { useEffect, useState } from "react";
import { Link } from "react-router";
import { subscribeToLatestRecipe } from "../services/recipeService";

export default function LatestRecipe({ userId }) {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    return subscribeToLatestRecipe(
      userId,
      (latest) => {
        setRecipe(latest);
        setLoading(false);
      },
      () => {
        setError("Could not load recent activity.");
        setLoading(false);
      }
    );
  }, [userId]);

  if (loading) return <output>Loading recent activity...</output>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <section>
      <h2>Latest recipe</h2>

      {recipe ? (
        <>
          <p>{recipe.firstName} + {recipe.secondName}</p>
          <p>{recipe.season} · {recipe.occasion}</p>
          <Link to={`/recipes?season=${recipe.season}`}>View recipes for this season</Link>
        </>
      ) : (
        <Link to="/lab">Create your first recipe</Link>
      )}
    </section>
  );
}