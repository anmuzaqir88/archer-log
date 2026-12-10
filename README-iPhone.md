# ARCHER LOG V2 — iPhone quick start

This is the Firebase-connected version of ARCHER LOG. It supports Admin/Viewer accounts, shared Firestore records, real-time updates while online, and Firestore offline cache in supported browsers.

For the complete deployment and first-account setup, follow `README-V2-SETUP.md`.

Open the deployed HTTPS GitHub Pages URL in Safari while online, refresh once so the updated service worker and Firebase modules can cache, then add it to the Home Screen. Both phones must sign in online at least once before relying on their offline caches.

Important: the old local-only version's records are migrated from the same browser storage when the first Admin signs in on that device and the matching records are not already in the cloud. Keep the first deployment and first Admin login on the iPhone that contains the original records. Export a JSON backup before upgrading as an extra safeguard.
