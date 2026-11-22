# My Gym Workout Plan – 12 Weeks

A simple offline-capable workout site. Plain HTML/CSS/JS, no build step, free on GitHub Pages.

## Files
- `index.html`, `style.css`, `app.js` – the page
- `workouts.js` – all workouts (edit this one)
- `sw.js` – service worker (offline support)
- `manifest.json` + `icons/` (192 and 512 PNG) – lets you "Add to Home Screen"

## Deploy on GitHub Pages
1. Sign in at github.com, click **+ > New repository**. Name it (e.g. `gym-plan`), set **Public**, click **Create repository**.
2. Click **uploading an existing file** (or **Add file > Upload files**). Drag in ALL files **and the `icons` folder**, then **Commit changes**.
3. Go to **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, click **Save**.
4. Wait 1–2 minutes. Your site is at: `https://<username>.github.io/<repo-name>/`

## Use it
- Open the site; today's workout shows automatically. Tap a day tab to switch.
- Set your **Start date** once (saved on your phone) to get "Week X of 12".
- Checkmarks reset automatically every Monday.

## Add direct YouTube video links
Open `workouts.js` on GitHub, click the pencil icon, and add a `video` field to an exercise:
```js
{ name: "Leg Press", sets: "3x12", rest: "90s", query: "leg press form beginner",
  video: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },
```
Without `video`, the button searches YouTube using `query`. Commit the change.

## IMPORTANT: after any edit, update the cache version
Open `sw.js` and change `CACHE_VERSION` (e.g. `"gym-v1"` to `"gym-v2"`). Otherwise your phone may keep showing the old offline copy. Open the site online twice to pick up the update.

## Add to Home Screen (Android Chrome)
Open your site URL in Chrome, tap the **⋮ menu**, then **Add to Home Screen** (or **Install app**). It will open full-screen and work offline after the first load.
