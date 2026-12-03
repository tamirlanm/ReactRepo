function getNotes(fragrance) {
  return new Set([
    ...fragrance.topNotes,
    ...fragrance.heartNotes,
    ...fragrance.baseNotes,
  ]);
}

function countMatches(firstValues, secondValues, selectedValue) {
  return Number(firstValues.includes(selectedValue))
    + Number(secondValues.includes(selectedValue));
}

export function compareFragrances(first, second, season, occasion) {
  const firstNotes = getNotes(first);
  const secondNotes = getNotes(second);

  const sharedNotes = [...firstNotes].filter((note) => secondNotes.has(note));
  const intensityGap = Math.abs(first.intensity - second.intensity);

  let balance = "Similar intensity";

  if (intensityGap === 1) {
    balance = "Slight difference in intensity";
  } else if (intensityGap >= 2) {
    const stronger = first.intensity > second.intensity ? first : second;
    balance = `${stronger.name} has a stronger intensity`;
  }

  return {
    sharedNotes,
    balance,
    seasonMatches: countMatches(first.seasons, second.seasons, season),
    occasionMatches: countMatches(first.occasions, second.occasions, occasion),
  };
}