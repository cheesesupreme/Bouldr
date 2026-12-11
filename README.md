# Climbing guides: put it on your phone

This folder is the finished app. Publishing it on GitHub Pages gives you a free link you can install on your phone like an app, and it keeps working with no signal.

## 1. Put it on GitHub (about 5 minutes, easiest on a computer)

1. Make a free account at github.com and sign in.
2. Click **+ → New repository**, name it (for example `crag-guides`) and choose **Public** (free Pages needs a public repository). Click **Create repository**.
3. Click **uploading an existing file**.
4. Drag in **everything inside this folder**: `index.html`, `sw.js`, `manifest.webmanifest`, the three `.png` icons **and the `crags` folder**. Keep the names exactly as they are. (If your browser won't take a folder, open the `crags` folder and drag its files into the repository one at a time after clicking **Add file → Upload files** and typing `crags/` at the start of the path, or use GitHub Desktop.)
5. Click **Commit changes**.
6. Go to **Settings → Pages**. Set **Source** to *Deploy from a branch*, branch **main**, folder **/ (root)**, then **Save**.
7. After a minute or two the page shows your link, like `https://YOURNAME.github.io/crag-guides/`.

## 2. Install it on your phone

- **iPhone:** open the link in **Safari**, tap **Share**, then **Add to Home Screen**.
- **Android:** open the link in **Chrome**, tap **⋮**, then **Install app**.

Open it once with signal, then tap **⬇ Save offline** on each crag card on the home screen (or **Save all offline** for every crag). That stores the guide and the map background for that crag.

## 3. Adding or changing a crag later

Upload the new `crags/` files and the new `index.html`, `sw.js` (all of them, replacing the old ones). Phones pick up the changes the next time they open the app with signal. You may need to open it twice.

## 4. Your ticks and notes

They're stored in the browser/app on each phone, separately for each crag. They don't sync. Use the ⓘ button on the home screen → **Save backup file** now and then (it covers every crag).

## Credits

Climb information and topo photos come from the sources named at the bottom of each crag's page (theCrag.com content is CC BY-SA, so keep that credit). Map tiles come from OpenStreetMap; keep the credit shown on the map.
