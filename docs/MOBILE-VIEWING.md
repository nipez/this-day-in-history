# View the prototype on your phone

The site is built and pushed to the **`gh-pages`** branch automatically. Because this repository is **private**, you need a one-time setup in GitHub (about 1 minute on your phone).

---

## Option A — GitHub Pages (recommended)

### Step 1: Make the repo public (free GitHub Pages)

On your phone, open:

**https://github.com/nipez/this-day-in-history/settings**

Scroll to **Danger Zone** → **Change repository visibility** → **Public**.

> Private repos need a paid GitHub plan for Pages. Public repos get free Pages.

### Step 2: Turn on Pages

Open:

**https://github.com/nipez/this-day-in-history/settings/pages**

Under **Build and deployment**:

- **Branch:** `gh-pages`
- **Folder:** `/ (root)`
- Tap **Save**

### Step 3: Open the app

Wait 2–5 minutes, then open:

**https://nipez.github.io/this-day-in-history/prototype/**

Tip: Safari → **Share** → **Add to Home Screen** for an app-like icon.

---

## Option B — Netlify Drop (keep repo private)

1. On a phone or tablet, zip the `prototype` folder (or use `prototype/standalone.html` only).
2. Open **https://app.netlify.com/drop** in the browser.
3. Upload the zip.
4. Netlify gives you a URL like `https://random-name.netlify.app` — open it on your phone.

`standalone.html` includes all styles, scripts, and history content in one file (no extra downloads).

---

## Option C — Stay private with GitHub Pro

If the repo must stay private, use **GitHub Pro** (or Team/Enterprise), then enable Pages in Settings as in Option A. The `gh-pages` branch is already deployed.

---

## Troubleshooting

| Problem | Fix |
|--------|-----|
| 404 on github.io | Pages not enabled yet, or repo still private on free plan |
| Blank “Loading…” | Hard-refresh; check that `content/events.yaml` exists on `gh-pages` |
| Works on desktop, not phone | Same URL; clear cache or try private browsing |

---

## What we deployed

- GitHub Action on every `main` push updates the **`gh-pages`** branch
- App path: `/prototype/index.html`
- Root redirect: `/` → `/prototype/`
