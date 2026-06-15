# Validation playbook

Run this **before** building the Expo/Supabase MVP. Goal: learn whether parents and kids will **complete**, **return**, and **pay** — in about one week, with the links you already have.

**Assets to share**

| Asset | URL |
|-------|-----|
| Marketing page | `https://nipez.github.io/this-day-in-history/` |
| App prototype | `https://nipez.github.io/this-day-in-history/prototype/` |

Local: `python3 -m http.server 8080` → `/` and `/prototype/`

---

## 1. Success criteria (decide up front)

### Go — proceed to MVP build

Meet **at least 4 of 5**:

| # | Criterion | Target |
|---|-----------|--------|
| 1 | Session completion | ≥70% of sessions finish **story + quiz** (or skip quiz but finish story) |
| 2 | Kid delight | ≥70% rate **4+ / 5** on “My kid would want to do this again” |
| 3 | Willingness to pay | ≥30% say **Yes** or **Probably** to $5.99/mo for full calendar + offline |
| 4 | Trust | ≥80% agree **“I’d trust this more than random history apps in my feed”** (4+ / 5) |
| 5 | Return intent | ≥50% say they’d use it **again tomorrow** |

### Pivot — change scope before build

- People love the **idea** but won’t finish the flow → simplify (shorter story, fewer taps).
- Parents like it but **won’t pay** → stronger free tier, different price, or school/B2B angle.
- Kids bored, parents interested → more game, less reading; or older age band (9–12).

### Kill — stop or shelve

Any of:

- &lt;40% session completion after 10+ tries  
- Median kid delight **&lt;3 / 5**  
- Repeated feedback: “I’d just use YouTube / ChatGPT / Wikipedia”  
- Parents won’t do it **with** their child (solo-kid use was not the design)  

---

## 2. Who to recruit (n = 8–12 minimum)

**Ideal mix**

| Segment | Count | Why |
|---------|-------|-----|
| Parents of kids 6–8 | 4 | Core audience |
| Parents of kids 9–12 | 4 | Quiz difficulty check |
| One teacher / homeschool parent | 2 | Distribution signal |

**Where to find them**

- Your network (friends, school group chat, PTA)  
- Parenting communities (follow group rules; no spam)  
- Local library / museum parent lists  

**Incentive (optional)**  
$10 gift card or “free year when we launch” for 20 minutes + follow-up message next day.

**Screen out**

- Parents who won’t sit with their child for 10 minutes  
- Kids outside 5–13 unless you’re testing a pivot  

---

## 3. Session protocol (20 minutes)

### Setup (2 min)

- Send link **before** the call: marketing page OR prototype directly.  
- Ask them to use **phone** if possible (real use case).  
- **Do not** explain every button — watch where they hesitate.

### Co-play task (10–12 min)

Say:

> “Pretend it’s a weekday. You and [child’s name] have about 5–10 minutes. I’d like you to try this like I’m not here. Think out loud if you’re comfortable.”

**Observe (check silently)**

- [ ] They start from home without help  
- [ ] Parent and child both engage during story  
- [ ] They tap at least one wow fact  
- [ ] They attempt the quiz (or skip — note which)  
- [ ] They reach the stamp / reward screen  
- [ ] They tap **Explore history calendar** (paywall) — note reaction  

**Log**

- Time to complete  
- Where they got stuck  
- Who drove interaction (parent vs kid)  
- Verbatim quotes (gold)  

### Debrief — parent only (5 min)

Use the script in [§4](#4-interview-script-parent-debrief). Child can leave.

### Next-day ping (async)

24 hours later, send [§5](#5-follow-up-message-24-hours). One reply is enough.

---

## 4. Interview script (parent debrief)

Read questions in order. Don’t lead with “trust” or “subscription” until Q8–10.

1. **First impression**  
   “What was that like in one sentence?”

2. **Child reaction**  
   “What did [child] say or do that stood out?”

3. **Learning**  
   “Did anyone learn something they didn’t know before?”

4. **Together vs alone**  
   “Was this better together, or could [child] do it alone?”

5. **Length**  
   “Too long, too short, or about right?”

6. **Return**  
   “Would you open this again tomorrow? Why or why not?”

7. **Compare**  
   “Have you seen history apps or ads like this? How does this compare?”  
   *(Listen for billing/trust complaints — don’t name competitors.)*

8. **Trust**  
   “How much would you trust this with your child? 1–5.”  
   “What would make you trust it more?”

9. **Paywall**  
   “You may have seen the calendar / Family Plus screen. What did you think?”

10. **Willingness to pay**  
    “If the free version is today + last 7 days, would you pay **$5.99/month** for the full year calendar and offline packs?”  
    - Yes / Probably / Maybe / No  
    “What price would feel fair?”

11. **Missing**  
    “What’s one thing you wished it had?”

12. **Recommendation**  
    “Would you tell another parent to try this? Why?”

**Optional child question (30 sec)**  
“What was your favorite part — the story, the facts, or the game?”

---

## 5. Follow-up message (24 hours)

```
Hi [Name] — quick follow-up on Time Travel Together (yesterday).

1) Did you think about trying it again today? Yes / No
2) One word for your kid’s reaction: ___
3) Anything you’d change?

Thanks — this directly shapes whether we build the real app.
```

---

## 6. Metrics sheet

Copy this table per session (spreadsheet or Notion).

| Field | Value |
|-------|--------|
| **Session ID** | 001 |
| **Date** | |
| **Parent** | First name / segment (6–8, 9–12, homeschool) |
| **Child age** | |
| **Device** | iPhone / Android / desktop |
| **Entry** | Marketing page / prototype direct |
| **Completed story** | Y / N |
| **Completed quiz** | Y / N / Skipped |
| **Saw paywall** | Y / N |
| **Time (minutes)** | |
| **Kid delight (1–5)** | |
| **Trust (1–5)** | |
| **Return tomorrow** | Y / N / Maybe |
| **Would pay $5.99/mo** | Yes / Probably / Maybe / No |
| **Fair price (open)** | |
| **NPS-style recommend** | 0–10 |
| **Top quote** | |
| **Friction notes** | |
| **Day-2 reply** | Y / N / Maybe |

### Roll-up (after n ≥ 8)

| Metric | Formula | Your result | Target |
|--------|---------|-------------|--------|
| Completion rate | (story done) / n | | ≥70% |
| Quiz engagement | (quiz attempted) / n | | ≥50% |
| Avg kid delight | mean rating | | ≥4.0 |
| Avg trust | mean Q8 | | ≥4.0 |
| WTP Yes+Probably | % | | ≥30% |
| Return tomorrow | % Yes | | ≥50% |
| Paywall viewed | % | | track |
| Recommend (9–10) | % promoters | | ≥40% optional |

---

## 7. What to watch in the prototype

| Screen | Good sign | Bad sign |
|--------|-----------|----------|
| Home | Tap “Start” without help | Confused what to do |
| Story | Read together; tap facts | Skip all text; parent does everything |
| Quiz | Laughing, guessing together | “This feels like homework” |
| Stamp | Smile; ask about streak | Rush past |
| Paywall | “That’s reasonable” / asks about trial | “Another subscription…” anger |

---

## 8. Synthesis workshop (60 min, after last interview)

1. **Affinity sort** — write quotes on sticky notes; group themes.  
2. **Top 3 delights** — double down in MVP.  
3. **Top 3 frictions** — fix in prototype or MVP spec.  
4. **Scorecard** — fill roll-up; mark Go / Pivot / Kill.  
5. **One-page decision** — see template below.

### Decision memo (template)

```markdown
## Validation decision — [date]

**Verdict:** Go / Pivot / Kill

**Sessions:** n = __

**Scores:** completion __% | delight __ | WTP __% | trust __ | return __%

**Best quote:**
> “…”

**Biggest friction:**

**MVP must-haves (max 5):**
1.
2.

**Explicitly not building yet:**
-

**Next step:**
```

---

## 9. If “Go” — order of build (reminder)

1. Waitlist on marketing page (optional email field)  
2. Expo shell + today’s flow + Supabase auth  
3. RevenueCat — one SKU, 7-day trial  
4. 90 days content in CMS  
5. TestFlight to everyone who said “Yes / Probably” to pay  
6. Measure D1/D7 retention before paid ads  

See [NEXT-STEPS.md](./NEXT-STEPS.md) for technical milestones.

---

## 10. Ethics & privacy

- Get verbal consent to take notes; don’t record kids without parent permission.  
- Don’t share child names in public write-ups.  
- Prototype stores streak in browser only — mention if asked.  
- If testing with strangers, avoid collecting emails until you have a privacy policy.

---

## Quick checklist

- [ ] Recruit 8–12 parent+child pairs  
- [ ] Share prototype link  
- [ ] Run 20-min sessions (observe + debrief)  
- [ ] Send 24h follow-up  
- [ ] Fill metrics sheet  
- [ ] Score against Go / Pivot / Kill  
- [ ] Write one-page decision memo  
- [ ] Only then start MVP build  
