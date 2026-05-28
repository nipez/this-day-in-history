# Product Requirements Document: Time Travel Together

**Product:** Family “This Day in History” app  
**Working title:** Time Travel Together  
**Repo:** `this-day-in-history`  
**Status:** Visual HTML prototype + 30-day content seed  
**Last updated:** 2026-05-28

---

## 1. Summary

A daily 5–10 minute ritual for parents and children (ages 6–12) to learn one curated historical event through story, facts, map context, and a co-play mini-game. Collectible stamps and gentle streaks encourage return without toxic gamification.

---

## 2. Goals

| Goal | Success signal |
|------|----------------|
| Make history memorable | >80% “learned something new” (in-app poll) |
| Enable co-play | Session designed for 2+ family members |
| Build trust | Sources visible to parents; sensitivity controls |
| Daily habit | D7 family retention >25% |

---

## 3. Users

- **Primary:** Parent/guardian (starts session, reviews sensitivity)
- **Secondary:** Child 6–12 (interaction, stamps)
- **Future:** Teacher (classroom mode, printable cards)

---

## 4. Core user flow (MVP)

1. **Home** — Today’s hero card, streak, family avatars  
2. **Story** — 30–60s summary → tap-to-reveal wow facts → map  
3. **Play** — One quiz type per day (rotating)  
4. **Reward** — Stamp + reflection prompt + team score  

See interactive flow: `/prototype/index.html`

---

## 5. Functional requirements

### 5.1 Content

- One **hero event** per calendar day (`MM-DD` key)
- Fields: `title_kid`, `year`, `theme`, `summary_30s`, `wow_facts[]`, `map`, `quiz`, `sources[]`
- Optional: `sensitive`, `people[]`, `reading_level`
- Backup event if primary flagged inappropriate
- **30-day seed** in `/content/events.yaml`

### 5.2 Quiz types (MVP: implement all in prototype; production rotate)

| Type | Interaction |
|------|-------------|
| `true_false` | Per-statement True/False |
| `order` | Drag-order sequence |
| `timeline` | Pick earliest year |
| `match` | Tap correct pairs |

### 5.3 Family

- Profiles: 1 parent + up to 4 kids (avatar only in MVP)
- **Team score** (not competitive between siblings by default)
- Streak stored locally (prototype); sync in production

### 5.4 Parent corner (V1)

- Source links per event
- Toggle: “Include sensitive topics”
- Screen-time / reminder settings

---

## 6. Non-functional requirements

- **Performance:** Today’s bundle < 200KB; first paint < 2s on 4G  
- **Accessibility:** WCAG 2.1 AA target; narration (TTS) in V1  
- **Privacy:** COPPA-aware; no child PII in MVP analytics  
- **Offline:** Cached “today” pack (V2)

---

## 7. Technical recommendation

| Layer | Choice |
|-------|--------|
| Prototype | Static HTML/CSS/JS + YAML |
| MVP app | Next.js PWA or Expo (React Native) |
| Auth / data | Supabase or Firebase |
| CMS | Sanity / Contentful importing YAML schema |
| Push | Daily “Today’s history is ready!” |

---

## 8. Out of scope (MVP)

- Full calendar browse (V1)
- Social sharing with child photos
- Ads in child UI
- User-generated events

---

## 9. Metrics

- D1 completion (story + quiz finished)
- Weekly family sessions
- Average session length (target 5–8 min)
- Parent NPS

---

## 10. Milestones

| Phase | Deliverable |
|-------|-------------|
| **Now** | HTML prototype + YAML seed + PRD |
| **MVP** | Auth, CMS pipeline, today flow, push, 90 days content |
| **V1** | Calendar, stamp album, parent corner |
| **V2** | Offline packs, classroom mode |

---

## 11. Open questions

- Brand final name (candidates: Time Travel Together, Day Detectives, History High-Five)
- Subscription price point for Family Plus
- Narration: human voice vs TTS per tier

---

## 12. Prototype usage

```bash
cd /path/to/this-day-in-history
python3 -m http.server 8080
# Open http://localhost:8080/prototype/
```

Today’s event loads from `content/events.yaml` by current date; fallback embedded in `prototype/app.js` if offline.
