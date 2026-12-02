// Minimal service worker (required for installability). Network-first; the app itself loads from Apps Script.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { /* pass-through */ });
