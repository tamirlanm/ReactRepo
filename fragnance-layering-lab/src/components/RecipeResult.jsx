export default function RecipeResult({ recipe }) {
  const notes = recipe.sharedNotes.length > 0
    ? recipe.sharedNotes.join(", ")
    : "No shared notes";

  return (
    <dl className="fragrance-details">
      <div>
        <dt>Shared notes</dt>
        <dd>{notes}</dd>
      </div>

      <div>
        <dt>Intensity balance</dt>
        <dd>{recipe.balance}</dd>
      </div>

      <div>
        <dt>Season match</dt>
        <dd>{recipe.season} — {recipe.seasonMatches}/2 fragrances</dd>
      </div>

      <div>
        <dt>Occasion match</dt>
        <dd>{recipe.occasion} — {recipe.occasionMatches}/2 fragrances</dd>
      </div>
    </dl>
  );
}