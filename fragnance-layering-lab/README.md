# Fragrance Layering Lab

Fragrance Layering Lab is a React end-term project for exploring fragrance notes, managing a personal fragrance wardrobe, and saving layering recipes.

- [Live application](https://tamirlanm.github.io/ReactRepo/fragnance-layering-lab/#/)
- [Catalog API example](https://fragrance-layering-catalog.tamirlan-kbtu.workers.dev/fragrances?page=1&pageSize=1)

## Features

- Browse, search, filter, sort, and paginate the fragrance catalog.
- Open a fragrance details page to inspect its notes and other attributes.
- Sign in and add bottles, samples, or decants to a personal wardrobe.
- Compare two wardrobe entries in the Layering Lab and save a recipe.
- Install the app as a PWA and revisit previously cached catalog data offline.

## Architecture

- **React and Vite** render the client. React Router manages navigation.
- **Redux Toolkit and RTK Query** manage catalog requests and results.
- **Cloudflare Workers** serve the fragrance list, details, and filter options.
- **Firebase Authentication** manages user sessions. **Firestore** stores wardrobe entries and saved recipes.
- **Workbox** precaches the app shell and caches catalog responses for offline use.

## Catalog API

| Route | Purpose |
| --- | --- |
| `GET /fragrances` | Paginated catalog with query parameters for search, filtering, and sorting |
| `GET /fragrances/:id` | Details for a single fragrance |
| `GET /catalog-filters` | Available catalog filter options |

## Local development

Create `.env.local` in the project directory and fill in the Firebase web app settings.

```dotenv
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_APP_ID=
VITE_CATALOG_API_URL=https://fragrance-layering-catalog.tamirlan-kbtu.workers.dev
```

```sh
npm ci
npm run dev
```

Run `npm run build` to create the production site in `dist`. The deployed client is hosted on GitHub Pages.