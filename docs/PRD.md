# Product Requirements Document: Time Travel Together

**Product:** Family “This Day in History” app  
**Working title:** Time Travel Together  
**Repo:** `this-day-in-history`  
**Status:** Visual HTML prototype + 30-day content seed + paywall wireframe  
**Last updated:** 2026-05-28

---

## 1. Summary

A daily 5–10 minute ritual for parents and children (ages 6–12) to learn one curated historical event through story, facts, map context, and a co-play mini-game. Collectible stamps and gentle streaks encourage return without toxic gamification.

**Positioning:** The compelling “did you know?” energy of short-form history apps (short-form social ads), built for **co-play** and **parent trust** — transparent pricing, App Store / Play subscriptions, and no bait-and-switch.

---

## 2. Goals

| Goal | Success signal |
|------|----------------|
| Make history memorable | >80% “learned something new” (in-app poll) |
| Enable co-play | Session designed for 2+ family members |
| Build trust | Sources visible; easy cancel; no surprise charges |
| Daily habit | D7 family retention >25% |
| Sustainable revenue | Conversion without Trustpilot-style billing complaints |

---

## 3. Users

- **Primary:** Parent/guardian (starts session, pays, reviews sensitivity)
- **Secondary:** Child 6–12 (interaction, stamps)
- **Future:** Teacher (classroom mode, printable cards)

---

## 4. Core user flow (MVP)

1. **Home** — Today’s hero card, streak, family avatars  
2. **Story** — 30–60s summary → tap-to-reveal wow facts → map  
3. **Play** — One quiz type per day (rotating)  
4. **Reward** — Stamp + reflection prompt + team score  
5. **Paywall** (prototype wireframe) — Shown when browsing full calendar or premium features  

See interactive flow: `/prototype/index.html`

---

## 5. Competitive reference (short-form history apps)

### What to adopt

| Pattern | Our implementation |
|---------|-------------------|
| One dramatic story per day | Curated hero event + kid title |
| Short, visual, “TikTok for history” pacing | 5-min ritual, illustrated hero |
| Daily return hook | Streak + stamp album |
| “Learn something wild” ad hook | Wow facts + quiz |

### What to avoid (documented user complaints)

| Anti-pattern | Our policy |
|--------------|------------|
| Web-only card checkout, hard cancel | **Apple / Google IAP only** for MVP |
| Ads promise video, ship audio only | Ship format before ad claims; label clearly |
| Hidden “premium” upsells after subscribe | **One paid tier:** Family Plus |
| Weekly surprise charges | Monthly or annual only; price on paywall |
| No self-serve account/cancel | Cancel via OS subscription settings + in-app link |
| AI-only support for billing | Link to App Store / Play + human support email |

---

## 6. Trust & monetization

### 6.1 Tiers

| Tier | Price (target) | Includes |
|------|----------------|----------|
| **Free** | $0 | Today’s story + game + stamp; last 7 days browse |
| **Family Plus** | $5.99/mo or $49.99/yr (IAP) | Full calendar, offline packs, 4 kid profiles, parent corner |

No second “premium” tier at launch. Trials: 7-day via App Store / Play only.

### 6.2 Billing rules (requirements)

- Subscriptions sold **only** through Apple App Store and Google Play (MVP).
- Paywall shows: price, period, renewal terms, links to Terms and Privacy.
- **Restore purchases** on paywall and settings.
- **Manage subscription** opens OS subscription settings (deep link).
- Receipt / entitlement synced to Supabase; Supabase is **not** the payment processor.
- Refunds handled per store policy; no web “enter card” flow for core app.

### 6.3 Paywall UX (wireframe in prototype)

- Headline: parent-focused (“Unlock a year of adventures together”)
- Feature checklist with honest limits (what free already includes)
- Primary CTA: Start 7-day free trial
- Secondary: Continue with free
- Trust row: “Cancel anytime in App Store · No hidden fees · Restore purchases”

### 6.4 Child / COPPA posture

- No ads in child-facing UI.
- Parent gate before any purchase or external link.
- Minimize child PII; profiles = avatar + nickname only.
- Analytics: aggregate, no behavioral ad targeting.

### 6.5 Ad & marketing checklist (before spend)

- [ ] Creative matches shipped format (illustration / audio / video).
- [ ] Subscription scope stated if not fully free.
- [ ] “Parents and kids together” where relevant.
- [ ] No “cancel anytime” unless IAP cancel path exists.

---

## 7. Functional requirements

### 7.1 Content

- One **hero event** per calendar day (`MM-DD` key)
- Fields: `title_kid`, `year`, `theme`, `summary_30s`, `wow_facts[]`, `map`, `quiz`, `sources[]`
- Optional: `sensitive`, `people[]`, `reading_level`
- Backup event if primary flagged inappropriate
- **30-day seed** in `/content/events.yaml`

### 7.2 Quiz types

| Type | Interaction |
|------|-------------|
| `true_false` | Per-statement True/False |
| `order` | Drag-order sequence |
| `timeline` | Pick earliest year |
| `match` | Tap correct pairs |

### 7.3 Family

- Profiles: 1 parent + up to 4 kids (avatar only in MVP)
- **Team score** (not competitive between siblings by default)
- Streak / entitlement: local in prototype; Supabase in production

### 7.4 Parent corner (V1)

- Source links per event
- Toggle: “Include sensitive topics”
- Screen-time / reminder settings
- Subscription status + manage link

---

## 8. Non-functional requirements

- **Performance:** Today’s bundle < 200KB; first paint < 2s on 4G  
- **Accessibility:** WCAG 2.1 AA target; narration (TTS) in V1  
- **Privacy:** COPPA-aware; no child PII in MVP analytics  
- **Offline:** Cached “today” pack (V2, Family Plus)

---

## 9. Technical stack

| Layer | Choice | Notes |
|-------|--------|-------|
| Prototype | HTML/CSS/JS + YAML | `/prototype/` + paywall wireframe |
| Client | **Next.js PWA** or **Expo** | App Store / Play distribution |
| Hosting (web) | **Vercel** or **Netlify** | Marketing site + PWA shell |
| Auth & data | **Supabase** | Families, streaks, settings, entitlements |
| Subscriptions | **RevenueCat** or native IAP | Source of truth for paid status |
| Content | **Sanity** / Contentful | Import YAML schema; editorial workflow |
| Push | FCM / APNs via Expo or OneSignal | “Today’s story is ready” |
| **Railway** | Defer to V2 | Only if needed: CMS webhooks, batch TTS, email digests |

**Do not** run parallel Postgres on Railway if using Supabase.

### Supabase tables (MVP sketch)

- `families`, `profiles`, `daily_completions`, `user_settings`
- `entitlements` (`plan`, `expires_at`, `store`, `revenuecat_id`)

Events stay in CMS until scale requires DB-backed calendar API.

---

## 10. Out of scope (MVP)

- Web credit-card checkout for subscriptions
- Second paid tier or weekly billing
- Full calendar browse without paywall (V1 gated)
- Social sharing with child photos
- Ads in child UI
- User-generated events

---

## 11. Metrics

| Metric | Target |
|--------|--------|
| D1 completion (story + quiz) | >40% |
| D7 retention (families) | >25% |
| Free → trial start | Track; benchmark after launch |
| Trial → paid | Track |
| Refund / billing support tickets | Near zero “can’t cancel” |
| Parent NPS | >50 |

---

## 12. Milestones

| Phase | Deliverable |
|-------|-------------|
| **Now** | Prototype + paywall wireframe + PRD + YAML seed |
| **MVP** | Expo/Next app, Supabase auth, IAP, 90 days content, push |
| **V1** | Full calendar, stamp album, parent corner, narration |
| **V2** | Offline packs, classroom mode, optional Railway workers |

---

## 13. Open questions

- Final brand name (Time Travel Together vs Day Detectives vs History High-Five)
- Exact IAP price after App Store tier research
- Narration: human voice vs TTS per tier
- Android vs iOS launch order

---

## 14. Prototype usage

```bash
cd /path/to/this-day-in-history
python3 -m http.server 8080
# Open http://localhost:8080/prototype/
```

- Today’s event loads from `content/events.yaml` by date.
- **Explore calendar** on home opens the paywall wireframe.
- Toggle “Family Plus” in prototype simulates unlocked calendar (localStorage).

Mobile / GitHub Pages: see [MOBILE-VIEWING.md](./MOBILE-VIEWING.md).
