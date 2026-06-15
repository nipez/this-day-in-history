# Next steps

## What you can see right now

| What | URL (after GitHub Pages is enabled) |
|------|-------------------------------------|
| **Marketing one-pager** | `https://nipez.github.io/this-day-in-history/` |
| **Interactive app prototype** | `https://nipez.github.io/this-day-in-history/prototype/` |
| **Paywall wireframe** | Prototype home → **Explore history calendar** |

### Local (any device on same Wi‑Fi)

```bash
cd this-day-in-history
python3 -m http.server 8080
```

- Marketing: http://YOUR-IP:8080/
- Prototype: http://YOUR-IP:8080/prototype/

### GitHub Pages (one-time on phone)

1. Repo **Settings → Pages** → Branch: **gh-pages**, folder **/**  
2. Wait a few minutes, open the URLs above.

See [MOBILE-VIEWING.md](./MOBILE-VIEWING.md) for details.

---

## Roadmap

### Phase 1 — Validate (now)

**→ Run [VALIDATION-PLAYBOOK.md](./VALIDATION-PLAYBOOK.md)** (8–12 families, ~1 week)

- [x] HTML prototype (story → quiz → stamp)
- [x] Paywall wireframe
- [x] Marketing landing page
- [x] 30-day content seed (`content/events.yaml`)
- [ ] Run validation playbook; score Go / Pivot / Kill

### Phase 2 — MVP app (4–8 weeks)

- [ ] **Expo** (React Native) or **Next.js PWA**
- [ ] **Supabase**: auth, family profiles, streaks, settings
- [ ] **RevenueCat** + Apple/Google IAP (Family Plus)
- [ ] Import YAML → **Sanity** CMS
- [ ] 90 days curated content
- [ ] Push: “Today’s adventure is ready”

### Phase 3 — V1

- [ ] Full calendar + stamp album
- [ ] Parent corner (sources, sensitivity toggle)
- [ ] Narration (TTS or human for top events)
- [ ] App Store / Play listing + trust-first ad creative

### Phase 4 — V2

- [ ] Offline packs
- [ ] Classroom mode
- [ ] Optional **Railway** worker (CMS webhooks, batch jobs only if needed)

---

## Suggested order of work

1. **Enable GitHub Pages** so you can demo on your phone without a laptop.  
2. **Parent interviews** using the prototype link.  
3. **Lock brand name** and App Store screenshots (use marketing page + phone mock).  
4. **Scaffold Expo app** wired to Supabase + same `events.yaml` shape.  
5. **Submit TestFlight** when IAP + today’s flow work end-to-end.

---

## Repo map

```
index.html              ← Marketing one-pager (you are here on Pages root)
marketing/styles.css
prototype/              ← Interactive app prototype
content/events.yaml     ← Curated events (CMS seed)
docs/PRD.md             ← Full product spec
docs/TRUST-MONETIZATION.md
```
