function countByField(items, field) {
  const counts = {};

  for (const item of items) {
    const value = item[field];
    counts[value] = (counts[value] ?? 0) + 1;
  }

  return counts;
}

function getTopOccasions(recipes) {
  if (recipes.length === 0) return "No recipes yet";

  const counts = countByField(recipes, "occasion");
  const highestCount = Math.max(...Object.values(counts));

  return Object.keys(counts)
    .filter((occasion) => counts[occasion] === highestCount)
    .sort((left, right) => left.localeCompare(right, "en"))
    .join(", ");
}

export function getDashboardStats(wardrobe, recipes) {
  const fragranceIds = wardrobe.map((entry) => entry.fragranceId);

  return {
    wardrobeCount: wardrobe.length,
    uniqueFragranceCount: new Set(fragranceIds).size,
    recipeCount: recipes.length,
    topOccasions: getTopOccasions(recipes),
    formats: countByField(wardrobe, "format"),
    seasons: countByField(recipes, "season"),
  };
}