const originalFragrances = require("./fragrances.json");

const collections = [
  {
    name: "Cedar", family: "woody", brand: "Lab Editions",
    heart: "iris", base: "cedar", season: "autumn",
  },
  {
    name: "Amber", family: "amber", brand: "Lab Editions",
    heart: "tonka bean", base: "amber", season: "winter",
  },
  {
    name: "Neroli", family: "citrus", brand: "Terrace Studio",
    heart: "neroli", base: "musk", season: "summer",
  },
  {
    name: "Rose", family: "floral", brand: "Petal House",
    heart: "rose", base: "sandalwood", season: "spring",
  },
  {
    name: "Vetiver", family: "woody", brand: "Root Studio",
    heart: "sage", base: "vetiver", season: "autumn",
  },
  {
    name: "Iris", family: "floral", brand: "Petal House",
    heart: "iris", base: "musk", season: "spring",
  },
  {
    name: "Fig", family: "green", brand: "Terrace Studio",
    heart: "fig leaf", base: "cedar", season: "summer",
  },
  {
    name: "Vanilla", family: "gourmand", brand: "Ember House",
    heart: "cacao", base: "vanilla", season: "winter",
  },
  {
    name: "Cypress", family: "aromatic", brand: "Root Studio",
    heart: "lavender", base: "cypress", season: "spring",
  },
  {
    name: "Suede", family: "leather", brand: "Ember House",
    heart: "violet", base: "suede", season: "autumn",
  },
];

const variations = [
  {
    name: "Dawn", top: "bergamot", season: "spring",
    occasion: "office", concentration: "EDT", intensity: 2, hours: 4,
  },
  {
    name: "Afterglow", top: "cardamom", season: "autumn",
    occasion: "evening", concentration: "EDP", intensity: 4, hours: 8,
  },
  {
    name: "Rain", top: "green tea", season: "spring",
    occasion: "casual", concentration: "EDT", intensity: 1, hours: 4,
  },
  {
    name: "Solstice", top: "lemon", season: "summer",
    occasion: "casual", concentration: "EDT", intensity: 2, hours: 5,
  },
  {
    name: "Embers", top: "pink pepper", season: "winter",
    occasion: "evening", concentration: "Parfum", intensity: 5, hours: 10,
  },
  {
    name: "Courtyard", top: "mandarin", season: "summer",
    occasion: "office", concentration: "EDT", intensity: 2, hours: 5,
  },
  {
    name: "Dusk", top: "plum", season: "autumn",
    occasion: "evening", concentration: "EDP", intensity: 4, hours: 7,
  },
  {
    name: "Frost", top: "juniper", season: "winter",
    occasion: "office", concentration: "EDP", intensity: 3, hours: 6,
  },
  {
    name: "Coast", top: "grapefruit", season: "summer",
    occasion: "casual", concentration: "EDT", intensity: 2, hours: 4,
  },
  {
    name: "Nocturne", top: "saffron", season: "winter",
    occasion: "evening", concentration: "Parfum", intensity: 5, hours: 9,
  },
];

function buildCatalog() {
  const fragrances = [...originalFragrances];

  for (const [index, collection] of collections.entries()) {
    for (const variation of variations) {
      const name = `${collection.name} ${variation.name}`;
      const id = name.toLowerCase().replaceAll(" ", "-");

      fragrances.push({
        id,
        name,
        brand: collection.brand,
        family: collection.family,
        concentration: variation.concentration,
        year: 2016 + index,
        intensity: variation.intensity,
        longevityHours: variation.hours,
        seasons: [...new Set([collection.season, variation.season])],
        occasions: [variation.occasion],
        topNotes: [variation.top],
        heartNotes: [collection.heart],
        baseNotes: [collection.base],
      });
    }
  }

  return fragrances;
}

module.exports = { buildCatalog };