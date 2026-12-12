# moosh

An iPhone-first personal event journal built with React, TypeScript, Vite, Firebase Authentication, and Cloud Firestore. Installable PWA with an offline app shell, persistent authentication, and offline Firestore writes.

## Development

Use Node 22 or newer.

```sh
npm ci
cp .env.example .env.local
# Fill in the Firebase web app configuration
npm run dev
```

Without Firebase configuration the app opens a clearly marked local demo. Demo records never upload to Firebase. Use `npm test` for search/date/filter tests and `npm run build` for the production build.

## Features

- Google and email/password sign-in
- Create, edit, and delete events with a custom title, description, timestamp, and reusable labels
- Full-text search, label filtering, last 7/30 days, four calendar months, all time, and custom inclusive date ranges
- Filter-aware event counts, active days, labels, frequency chart, and label breakdown
- JSON export, iPhone home screen installation, reduced-motion support, responsive navigation

## Firebase

Project: `moosh-journal-shyalon`. Database: `(default)` in `eur3`.

1. In Firebase Authentication, click Get started if needed. Enable Email/Password and Google. Select a support email for Google.
2. Add `shyalon.github.io` and `localhost` to Authentication → Settings → Authorized domains.
3. Web config lives in `.env.local` (ignored by Git). Public Firebase web configuration is passed through GitHub repository variables. Never add service account credentials to this app.
4. Deploy rule changes using `firebase deploy --only firestore:rules --project moosh-journal-shyalon`.

Events are stored under `users/{uid}/events/{id}`. Rules restrict reads and writes to the signed-in owner and validate event fields. Cached events remain on a trusted device; signing out does not erase the browser's IndexedDB cache. The app never displays the preceding user's data to another account. Clear site data on shared devices.

## GitHub Pages

Repository: https://github.com/ShyAlon/moosh

Live URL: https://shyalon.github.io/moosh/

The Deploy Moosh workflow runs tests, builds the PWA, and deploys on every push to `main`. Pages source must be GitHub Actions. Repository variables: `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID`. The workflow derives Vite's base path from Pages configuration, so all assets, manifest, and service worker work under `/moosh/`.

On iPhone: open the live URL in Safari → Share → Add to Home Screen. Sign in from the installed app to retain the session there. First load and sign-in require connectivity; subsequent offline changes synchronize when connectivity returns. Browser storage may be evicted by the operating system; Firestore is the authoritative copy after sync.
