# ISIP Archives — Netlify deploy

## What's in here
- `index.html` — the app (Apple-style UI, accounts, albums, 15GB cap per album)
- `netlify/functions/kv.js` — a small serverless function that reads/writes data using Netlify Blobs (Netlify's built-in storage)
- `netlify.toml` — tells Netlify where the functions live and adds a `/api/*` shortcut
- `package.json` — lists the one dependency (`@netlify/blobs`) the function needs

## Easiest way to deploy: connect a GitHub repo
1. Put this whole folder into a new GitHub repo (create one on github.com, then upload these files, or `git init` + `git add .` + `git commit` + push).
2. On https://app.netlify.com, click **Add new site → Import an existing project**, choose GitHub, and pick the repo.
3. Leave **Build command** empty and **Publish directory** as `.` (it's already set in `netlify.toml`).
4. Click **Deploy**. Netlify will install `@netlify/blobs` and set up the function automatically — no extra config needed, Blobs works with zero setup on Netlify's side.

## Alternative: deploy from your own computer with the Netlify CLI
```bash
npm install -g netlify-cli
cd isip-archives          # this folder
npm install
netlify deploy --prod
```

## After it's live
Open the site URL — you'll land on the sign-in screen. The first person to type a name creates an account with a password; everyone after that either signs in (if the name exists) or creates their own. All albums/photos are shared across everyone visiting the site, stored via Netlify Blobs, with no size surprises (Netlify Blobs supports individual objects up to 5GB — the 15GB figure is a per-album cap the app enforces itself, not a platform limit).

No environment variables or manual setup are required for Blobs — Netlify wires that up automatically for any function running on your site.
