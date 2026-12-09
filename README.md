# Camels Hump bouldering guide: put it on your phone

This folder is a ready-to-publish copy of the guide. Publishing it on GitHub Pages gives you a free link that you can install on your phone like an app, and it keeps working with no signal.

## 1. Put it on GitHub (about 5 minutes, easiest on a computer)

1. Make a free account at github.com and sign in.
2. Click **+ → New repository**. Name it something like `camels-hump` and choose **Public** (free Pages needs a public repository). Click **Create repository**.
3. On the new repository page click **uploading an existing file**.
4. Unzip this folder and drag in **all of the files** (`index.html`, `sw.js`, `manifest.webmanifest`, and the three `.png` icons). Don't upload the folder itself, only the files, and keep the names exactly as they are.
5. Click **Commit changes**.
6. Go to **Settings → Pages**. Under **Build and deployment** set **Source** to *Deploy from a branch*, choose branch **main** and folder **/ (root)**, then click **Save**.
7. Wait a minute or two. The page then shows your link, which looks like `https://YOURNAME.github.io/camels-hump/`.

## 2. Install it on your phone

- **iPhone:** open the link in **Safari**, tap **Share**, then **Add to Home Screen**.
- **Android:** open the link in **Chrome**, tap **⋮**, then **Install app** (or **Add to Home screen**).

**Open it once with signal.** That's when the phone saves the guide for offline use. In the app, open **🗺 Map** and tap **⬇ Save offline** (also with signal) to keep the map background.

## 3. Updating later

Replace `index.html` in the repository (**Add file → Upload files**, same name). Phones pick up the new version the next time they open the app with signal (you may need to open it twice). If a phone seems stuck on an old version, change `mac-v1` to `mac-v2` on the first line of `sw.js` and commit.

## 4. Your ticks and notes

They are stored inside the browser or app on each phone. They don't sync, and a new link (or clearing browser data) starts empty. Use the ⓘ button → **Save backup file** now and then, and **Restore from file** on a new phone.

## Notes

- The climb information is from theCrag (Dec 2026). Map tiles come from OpenStreetMap and the video links go to YouTube, so those need signal unless the map was saved offline.
- Please keep the OpenStreetMap credit that shows on the map.
