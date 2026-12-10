# ARCHER LOG — iPhone Offline PWA

This package turns the existing Archer Log tracker into an installable Progressive Web App (PWA) for iPhone.

## What stays offline
- Athlete profile and session records remain in the browser storage on the iPhone.
- Scores, sight settings, distance, target face, location, dates, dashboard, CSV export and JSON backup remain local.
- There is no login, no cloud database and no record upload in this app.
- The service worker caches the app shell so it can reopen without an internet connection after the first successful online load.

## Important iPhone setup
A service worker must be installed from a secure HTTPS website (or localhost for development). Opening `index.html` straight from the Files app is not enough for reliable Home Screen offline-app installation.

1. Upload the CONTENTS of this folder to a static HTTPS host (for example, a static GitHub Pages or Netlify site). Keep the folder structure, including `icons/`.
2. On the iPhone, open the HTTPS address using Safari while online.
3. Wait for the page to finish loading. Refresh once while still online so the service worker can take control and cache the app shell.
4. In Safari, tap Share → Add to Home Screen. Turn on **Open as Web App** (if shown), then tap Add.
5. Launch ARCHER LOG from the new Home Screen icon while online once, then test by turning on Airplane Mode and reopening it.
6. Create the athlete profile and records inside the installed Home Screen app. Use the same icon for future entries.

## Storage and backups
- The hosted files provide the app only; the tracker does not send athlete records to the host.
- The installed Home Screen app keeps its own local browser storage. Start entering real data after installing and opening the Home Screen icon.
- Do not delete the Home Screen app or clear its website data unless you have a backup.
- Regularly use **Backup data → Download backup penuh (.json)** and keep the JSON file in iCloud Drive or Files. That backup is a file you control; it is not automatic cloud sync.
- Use Restore to recover from a backup.

## Hosting note
This is a static site. It needs HTTPS for the one-time installation/cache setup, but it does not need a backend, database, account or paid app-store listing. Hosting access may be public; the records stay on the individual device because the app has no record-upload code.
