import ScentBottle from "../components/ScentBottle";
import { useContext, useEffect, useState } from "react";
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
    <div className="recipes-page">
      <header className="recipes-heading">
        <h1>Saved recipes</h1>
        {recipes.length > 0 && (
          <Link className="button" to="/lab">Create a combination</Link>
        )}
      </header>

      <fieldset className="recipe-seasons">
  <legend>Filter by season</legend>
        {["", "spring", "summer", "autumn", "winter"].map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={season === value}
            onClick={() => setParams(value ? { season: value } : {})}
          >
            {value || "All seasons"}
          </button>
        ))}
      </fieldset>

      {visibleRecipes.length === 0 ? (
        <section className="recipe-empty">
          <div className="recipe-empty__art" aria-hidden="true">
            <ScentBottle fragrance={{ family: "amber", concentration: "EDP" }} />
            <ScentBottle fragrance={{ family: "floral", concentration: "Parfum" }} />
          </div>
          <h2>{season ? `No recipes for ${season}` : "No saved recipes yet"}</h2>
          <p>{season ? "Try another season or create a new combination." : "Pair two fragrances from your wardrobe in the Lab to save your first recipe."}</p>
          <Link className="button" to="/lab">Create a combination</Link>
        </section>
      ) : (
        <div className="recipe-grid">
          {visibleRecipes.map((recipe) => (
            <article key={recipe.id}>
              <h2>{recipe.firstName} + {recipe.secondName}</h2>
              <RecipeResult recipe={recipe} />
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
