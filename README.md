# This Day in History

## See it now

| Experience | Path |
|------------|------|
| **Marketing site** | [/](index.html) — one-pager for parents |
| **App prototype** | [/prototype/](prototype/) — full daily flow + paywall |
| **Next steps** | [docs/NEXT-STEPS.md](docs/NEXT-STEPS.md) |
| **Validate before build** | [docs/VALIDATION-PLAYBOOK.md](docs/VALIDATION-PLAYBOOK.md) |

GitHub Pages (when enabled): `https://nipez.github.io/this-day-in-history/`

**Time Travel Together** — a family-friendly “today in history” app for parents and kids (ages 6–12). One curated event per day: story, wow facts, mini-game, and collectible stamps.

## What's in this repo

| Path | Description |
|------|-------------|
| [`docs/PRD.md`](docs/PRD.md) | Product requirements (MVP scope, metrics, roadmap) |
| [`docs/VALIDATION-PLAYBOOK.md`](docs/VALIDATION-PLAYBOOK.md) | Parent testing script, metrics, Go/Pivot/Kill criteria |
| [`content/events.yaml`](content/events.yaml) | 30-day curated event seed (CMS-ready schema) |
| [`prototype/`](prototype/) | **Visual HTML prototype** — interactive daily flow |

## Try the prototype (fastest)

From the repo root:

```bash
python3 -m http.server 8080
```

Open **http://localhost:8080/prototype/** in your browser.

The prototype includes:

- Today's hero card (loads from `content/events.yaml` by date)
- Story mode with tap-to-reveal facts
- Quiz (order, true/false, timeline, or match — depends on the day)
- Stamp reward + streak (localStorage)

## Content format

Events are keyed by `MM-DD`. Example:

```yaml
"05-28":
  title_kid: "The day a famous orange bridge opened!"
  year: 1937
  theme: invention
  summary_30s: "..."
  wow_facts: [...]
  map: { lat: 37.82, lng: -122.48, label: "San Francisco, California" }
  quiz:
    type: order
    items: ["Towers rise...", "Cables are spun...", "Deck opens..."]
  sources: ["https://..."]
```

## Next: full build

Recommended stack: **Next.js PWA** or **Expo**, **Supabase**, **Sanity CMS**, daily push notifications. See PRD for phased milestones.

## Live demo (mobile-friendly)

**https://nipez.github.io/this-day-in-history/prototype/**

Deployed automatically via GitHub Pages on every push to `main`.

**First time on mobile?** See [docs/MOBILE-VIEWING.md](docs/MOBILE-VIEWING.md) (repo must be public for free Pages).


## Product & billing

- [PRD](docs/PRD.md) — positioning and trust-first monetization
- [Trust & monetization](docs/TRUST-MONETIZATION.md) — summary
- Prototype paywall: tap **Explore history calendar** on the home screen
