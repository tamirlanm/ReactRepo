import { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { subscribeToRecipes } from "../services/recipeService";
import RecipeResult from "../components/RecipeResult";
import { Link, useSearchParams } from "react-router";

export default function RecipesPage() {
  const { user } = useContext(AuthContext);
  return <UserRecipes key={user.uid} userId={user.uid} />;
}

function UserRecipes({ userId }) {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [params, setParams] = useSearchParams();
  const season = params.get("season") ?? "";

  const visibleRecipes = season
      ? recipes.filter((recipe) => recipe.season === season)
      : recipes;

  useEffect(() => {
    return subscribeToRecipes(
      userId,
      (items) => {
        setRecipes(items);
        setLoading(false);
      },
      () => {
        setError("Could not load your saved recipes.");
        setLoading(false);
      }
    );
  }, [userId]);

  if (loading) return <output>Loading recipes...</output>;
  if (error) return <p role="alert">{error}</p>;

  return (
  <>
    <h1>Saved recipes</h1>
    <Link to="/lab">Create a combination</Link>

    <div className="catalog-controls">
      <label>
        <span>Season</span>
        <select
          value={season}
          onChange={(event) => {
            const value = event.target.value;
            setParams(value ? { season: value } : {});
          }}
        >
          <option value="">All seasons</option>
          <option value="spring">Spring</option>
          <option value="summer">Summer</option>
          <option value="autumn">Autumn</option>
          <option value="winter">Winter</option>
        </select>
      </label>
    </div>

    {visibleRecipes.length === 0 && (
      <p>
        {season
          ? `No saved recipes for ${season}.`
          : "Your recipe collection is empty."}
      </p>
    )}

    {visibleRecipes.map((recipe) => (
      <article key={recipe.id}>
        <h2>{recipe.firstName} + {recipe.secondName}</h2>
        <RecipeResult recipe={recipe} />
      </article>
    ))}
  </>
);
}