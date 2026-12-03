function normalize(value) {
  return String(value ?? "").trim().toLowerCase();
}

function containsNote(fragrance, note) {
  const notes = [
    ...fragrance.topNotes,
    ...fragrance.heartNotes,
    ...fragrance.baseNotes,
  ];

  return notes.includes(note);
}

function getCatalogPage(fragrances, query) {
  const search = normalize(query.q);
  const family = normalize(query.family);
  const season = normalize(query.season);
  const note = normalize(query.note);
  const concentration = normalize(query.concentration);
  const occasion = normalize(query.occasion);

  const filtered = fragrances.filter((fragrance) => {
    const searchableText = normalize(`${fragrance.name} ${fragrance.brand}`);

    if (search && !searchableText.includes(search)) return false;
    if (family && fragrance.family !== family) return false;
    if (season && !fragrance.seasons.includes(season)) return false;
    if (note && !containsNote(fragrance, note)) return false;
    if (concentration && normalize(fragrance.concentration) !== concentration) {
      return false;
    }
    if (occasion && !fragrance.occasions.includes(occasion)) return false;

    return true;
  });

  if (query.sort === "year-desc") {
    filtered.sort((a, b) => b.year - a.year || a.name.localeCompare(b.name));
  } else {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  const pageSize = Number(query.pageSize ?? 12);
  const requestedPage = Number(query.page ?? 1);
  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const page = Math.min(requestedPage, Math.max(1, totalPages));
  const start = (page - 1) * pageSize;

  return {
    items: filtered.slice(start, start + pageSize),
    total,
    page,
    pageSize,
    totalPages,
  };
}

function getCatalogFilters(fragrances) {
  const families = new Set();
  const seasons = new Set();
  const notes = new Set();
  const concentrations = new Set();
  const occasions = new Set();

  for (const fragrance of fragrances) {
    families.add(fragrance.family);
    concentrations.add(fragrance.concentration);

    for (const season of fragrance.seasons) seasons.add(season);
    for (const occasion of fragrance.occasions) occasions.add(occasion);

    const pyramid = [
      ...fragrance.topNotes,
      ...fragrance.heartNotes,
      ...fragrance.baseNotes,
    ];

    for (const note of pyramid) notes.add(note);
  }

  return [
    { key: "family", label: "Family", options: [...families].sort() },
    { key: "season", label: "Season", options: [...seasons].sort() },
    { key: "note", label: "Note", options: [...notes].sort() },
    {
      key: "concentration",
      label: "Concentration",
      options: [...concentrations].sort(),
    },
    { key: "occasion", label: "Occasion", options: [...occasions].sort() },
  ];
}

module.exports = { getCatalogPage, getCatalogFilters };