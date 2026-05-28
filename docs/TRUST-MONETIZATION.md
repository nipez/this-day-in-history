# Trust & monetization (summary)

Full requirements live in [PRD.md](./PRD.md) §5–6 and §9.

## Principles

1. **Compelling daily hooks, parent-safe business** — dramatic daily stories; no web card traps.
2. **One paid tier** — Family Plus; no surprise premium upsells.
3. **Apple / Google IAP only** (MVP) — cancel in OS settings; RevenueCat → Supabase entitlements.
4. **Under-promise in ads** — ship the format you advertise.

## Prototype

Open **Explore history calendar** on the home screen to view the paywall wireframe. **Start 7-day free trial** simulates unlock (localStorage); production uses real IAP.

## Stack

| Piece | Role |
|-------|------|
| Supabase | Auth, profiles, streaks, entitlement flags |
| RevenueCat / IAP | Payments |
| Vercel / Expo | App delivery |
| Railway | Optional V2 workers only |
