# Fragrance Layering Lab

Fragrance Layering Lab is a React end-term project for exploring a fictional fragrance catalog, managing a personal wardrobe, and creating fragrance layering recipes. The catalog contains 103 fragrances designed for this project.

- [Live application](https://tamirlanm.github.io/ReactRepo/fragnance-layering-lab/#/)
- [Source code](https://github.com/tamirlanm/ReactRepo/tree/main/fragnance-layering-lab)
- [Catalog API example](https://fragrance-layering-catalog.tamirlan-kbtu.workers.dev/fragrances?page=1&pageSize=1)

## Features

- **Catalog.** Search by name or brand, filter by family, season, note, concentration, and occasion, and sort by name or release year. Search and filter settings are stored in the URL.
- **Fragrance details.** View the brand, family, concentration, release year, intensity, longevity, seasons, occasions, and top, heart, and base notes.
- **Accounts.** Sign up or sign in with Firebase Authentication. A protected profile shows the signed-in email and the latest saved recipe.
- **Wardrobe.** Add fragrances as bottles, samples, or decants. View, edit, and remove personal entries stored in Firestore.
- **Layering Lab.** Select two different fragrances from the wardrobe and choose a season and occasion. The app compares shared notes and intensity, shows how many fragrances match the selected season and occasion, and lets the user save the result as a recipe.
- **Dashboard.** View wardrobe entries, unique fragrances, saved recipes, and the most frequent occasion. Browse breakdowns by fragrance format and recipe season.
- **PWA.** Install the app on supported browsers. Workbox precaches the app shell and uses a network-first strategy for public catalog requests so previously visited catalog data can be viewed offline.

## Architecture

The React frontend is built with Vite and hosted on GitHub Pages. React Router handles navigation, lazy-loaded pages, and protected routes. Redux Toolkit and RTK Query manage catalog requests and their in-memory cache. Cloudflare Workers serve the catalog API. Firebase Authentication manages sessions, and Firestore stores user-specific wardrobe entries and recipes.

## Local setup

Use Node.js 24.12 or later and npm. From the repository root, run:

```sh
cd fragnance-layering-lab
npm ci
```

Create `.env.local` inside `fragnance-layering-lab` and fill in the Firebase web app settings.

```dotenv
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_APP_ID=
VITE_CATALOG_API_URL=https://fragrance-layering-catalog.tamirlan-kbtu.workers.dev
```

For a separate Firebase project, enable Email/Password sign-in, create a Firestore database, and configure rules that scope wardrobe and recipe access to each document's owner.

```sh
npm run dev
```

Run `npm run build` to create the production site in `dist`, or `npm run preview` to preview that build. Vite reads the `VITE_` variables at build time, so make sure `.env.local` or equivalent environment variables are available before building for GitHub Pages.

## Catalog API

Base URL: `https://fragrance-layering-catalog.tamirlan-kbtu.workers.dev`

| Method and route | Response |
| --- | --- |
| `GET /fragrances` | Paginated catalog with `items`, `total`, `page`, `pageSize`, and `totalPages` |
| `GET /fragrances/:id` | A single fragrance by ID. Returns `404` for an unknown ID |
| `GET /catalog-filters` | An array of filter definitions with `key`, `label`, and `options` |

The Worker serves JSON on these routes. The root path `/` returns `404`.

### Catalog query parameters

| Parameter | Meaning |
| --- | --- |
| `q` | Case-insensitive search by fragrance name or brand |
| `family` | Fragrance family, for example `amber` |
| `season` | Season, for example `winter` |
| `note` | A note in any layer of the fragrance, for example `vanilla` |
| `concentration` | `EDT`, `EDP`, or `Parfum` |
| `occasion` | Occasion, for example `casual` |
| `sort` | Name A–Z by default. Use `year-desc` for newest first |
| `page` | Positive page number. Defaults to `1` |
| `pageSize` | Integer from `1` to `50`. Defaults to `12` |

Example: `/fragrances?family=amber&sort=year-desc&page=1&pageSize=6`

## Data models

| Model | Storage and fields |
| --- | --- |
| **Fragrance** | Catalog API record. Strings: `id`, `name`, `brand`, `family`, `concentration`. Numbers: `year`, `intensity`, `longevityHours`. String arrays: `seasons`, `occasions`, `topNotes`, `heartNotes`, `baseNotes`. |
| **Wardrobe entry** | Firestore document under `users/{uid}/wardrobe/{entryId}`. Stores `fragranceId`, `name`, `format` (`bottle`, `sample`, or `decant`), and `comment`. |
| **Recipe** | Firestore document under `users/{uid}/recipes/{recipeId}`. Stores both wardrobe entry IDs, fragrance IDs and names, `season`, `occasion`, `sharedNotes`, an intensity comparison in `balance`, match counts in `seasonMatches` and `occasionMatches`, and a server timestamp in `createdAt`. |