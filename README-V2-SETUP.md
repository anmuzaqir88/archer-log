# ARCHER LOG V2 — Real-time + Offline

## What this version adds
- Firebase Email/Password login.
- Admin and Viewer roles.
- Cloud Firestore records shared between approved family accounts.
- Real-time updates while connected to the internet.
- Firestore persistent local cache and queued writes for offline periods (supported browser required).
- Migration of the previous local-only profile and sessions on the first Admin login, if the cloud collection is empty.
- Existing CSV export and JSON backup/restore.
- Six Ends selected by default for new scorecards.

## Firebase configuration
The Firebase web app config is embedded in `index.html`. Firebase web config is public client configuration; Firestore Security Rules and Authentication protect the data.

## Deployment to GitHub Pages
1. Keep a backup of your current GitHub repository contents.
2. Extract this ZIP.
3. Upload the CONTENTS of this folder to the root of `anmuzaqir88/archer-log`, replacing `index.html`, `service-worker.js`, `manifest.webmanifest`, and the `icons/` files. Also upload `firestore.rules` and this README if you like; GitHub Pages does not publish the rules file as an active ruleset.
4. Commit the changes and wait for GitHub Pages deployment to finish.
5. Open `https://anmuzaqir88.github.io/archer-log/` in Safari while online, refresh once, then launch from the Home Screen. The service worker cache is versioned `v2`.

## Install Firestore Security Rules
1. Firebase Console → Firestore Database → Rules.
2. Replace the editor contents with the complete contents of `firestore.rules`.
3. Click Publish.

These rules deliberately deny all access until a user has an approved role document.

## Create the first Admin account
1. Open the updated ARCHER LOG website while online.
2. On the login screen, enter the Admin email and password, then choose `Daftar akaun baharu`.
3. The app shows the account UID because the account is not yet assigned a role.
4. Firebase Console → Authentication → Users. Find the same email and copy its UID.
5. Firebase Console → Firestore Database → Data → Start collection. Collection ID: `users`.
6. Document ID: paste the Admin UID exactly.
7. Add a field: `role` (type `string`) = `admin`. Optionally add `email` (string) for your own reference. Save.
8. Return to ARCHER LOG and log out/in, or wait for the role listener to detect the new document. The app should open in Admin mode.

## Add Wife as Viewer
1. On your wife's phone, open the same website while online.
2. Choose `Daftar akaun baharu` with her email and a password she keeps private.
3. In Firebase Console → Authentication → Users, copy her UID.
4. In Firestore Data, create another document in `users` with Document ID = her UID.
5. Set `role` (string) = `viewer` and optionally `email` (string).
6. She can log in and view the same athlete profile and records. Add/edit/delete controls are hidden for Viewer.

## Data model
- `/users/{uid}` — role mapping (`admin` or `viewer`). Create only in Firebase Console.
- `/athletes/main` — shared athlete profile.
- `/athletes/main/sessions/{sessionId}` — training and competition records.

## Offline notes
- Both phones must log in online at least once so their account and records can be cached.
- Real-time sharing needs internet. When offline, the app displays cached records and Firestore queues writes while persistent cache is available; they synchronize when online again.
- First-time PWA installation needs a successful online load so the service worker can cache the app shell and Firebase SDK modules. After deployment, open the site online, refresh, then test Airplane Mode.
- Do not clear Safari website data or delete the Home Screen app without exporting a JSON backup first.
- If Firestore persistent cache is unavailable in a browser, the app falls back to memory cache. Offline behavior will then be limited in that browser.

## Security notes
- Do not share Google passwords, Firebase service-account JSON, or Admin SDK private keys.
- The client Firebase API key is not a database password. Keep the Firestore rules published and do not replace them with public test rules.
- Anyone may create an Authentication account, but accounts without an approved `/users/{uid}` role document cannot read or write athlete data.
