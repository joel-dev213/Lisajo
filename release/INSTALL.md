# Installing Lisajo

Lisajo is a Progressive Web App (PWA). One download works on Ubuntu, other laptops
and phones — install it from a browser, no app store required.

## Download

Grab `Lisajo-v<version>-web.zip` (or `.tar.gz`) from this folder or from the
repository's Releases page. Verify it with `sha256sum -c SHA256SUMS.txt`.

Extract it and serve the folder over **HTTPS or http://localhost** (service workers
do not run from plain `file://`):

```sh
unzip Lisajo-v0.1.0-web.zip -d lisajo
cd lisajo
python3 -m http.server 8080
# open http://localhost:8080
```

For a persistent install, put the extracted files on any static host (GitHub Pages,
Nginx, Netlify, etc.) and open the public URL.

## Ubuntu / Linux laptop

1. Open the hosted URL in Chrome or Edge.
2. Click the **Install app** button in Lisajo (or the browser's install icon in the
   address bar) and confirm.
3. Lisajo opens in its own window and can be launched from the applications menu.

## macOS / Windows laptop

Same steps in Chrome or Edge: open the URL, choose **Install app**, and launch it
from the desktop, Start menu or Launchpad.

## Android phone

1. Open the URL in Chrome.
2. Tap the three-dot menu → **Install app** / **Add to Home screen**.
3. Lisajo appears on the home screen and runs full-screen, even offline.

## iPhone / iPad

1. Open the URL in Safari.
2. Tap the **Share** button → **Add to Home Screen** → **Add**.
3. Lisajo appears on the home screen. (The in-app Install button shows this hint.)

## Notes

- Once installed, the app shell is cached and the UI works offline. Changes made in
  the app are still in-memory only — there is no backend or database yet.
- To update, replace the hosted files with a newer release; the app refreshes its
  cached shell on the next online launch.
