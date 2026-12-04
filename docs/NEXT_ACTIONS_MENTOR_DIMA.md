# Next actions — after mentor call with Dima (Dec 2026)

**Source:** Anastasia’s notes from call with Dima (Lebanese-Canadian mentor).  
**Team:** Anastasia (product / BD / families) · Jorge (product build / agent behaviour)  
**Follow-up:** Connect with Dima on LinkedIn; she offered more marketing / BD ideas later.

---

## Immediate product decisions (this week)

| # | Decision | Owner | Do this |
|---|----------|--------|---------|
| 1 | **English-first** | Jorge + Anastasia | Hide Arabic language toggle in Parent / setup until AR quality is approved. Keep AR strings in code if useful later; do not show the switch. |
| 2 | **Age modes stay** | Both | Keep Little / Explorer / Teen chrome. Write one paragraph each: what differs (voice, UI, activities, independence). |
| 3 | **Teen: validate or narrow** | Anastasia leads | Run discovery on “why not ChatGPT?” before building career orientation. If no clear pull, **pause Teen as a launch focus** (keep code; don’t market 13–17 first). |
| 4 | **Curriculum = adaptable** | Jorge | Treat curriculum picker as **market config**, not Dubai-only identity. Pitch/GTM: “many school systems, one shared core.” |

---

## 1. Family interviews (customer discovery)

**Goal:** 15–25 short parent conversations in 2–3 weeks. Not demos first — **pain first**.

### The one question (always ask)

> “What are your biggest pain points when it comes to your children’s tutoring or after-school education?”

Then shut up. Follow only with:
- “Can you tell me about the last time that happened?”
- “What have you already tried?”
- “What would ‘better’ look like for you?”

**Do not** pitch Wondrix in the first 10 minutes. Optional at the end: “We’re building something for home learning — would you try a 10‑minute prototype later?”

### Who to talk to

| Priority | Who | Why |
|----------|-----|-----|
| A | Parents of ages **5–10** (Little / Explorer) | Core launch segment |
| B | Parents of **11–14** | Bridge + teen question |
| C | Parents of **15–17** | Only if testing Teen / career angle |
| Any language | English-speaking OK | Matches English-first launch |

Sources: school WhatsApp groups, expat parent groups, friends-of-friends, Dubai Create / Founding Tester list, LinkedIn soft asks, Dima’s network later.

### How to run one interview (20–30 min)

1. Book a call or coffee; say it’s research, not a sales call.  
2. Consent: “I’ll take notes; no child names in shared docs.”  
3. Ask the pain question → 2–3 stories.  
4. Optional: age of child, curriculum, what they spend on tutoring.  
5. Thank them; ask “who else should I talk to?” (referral).  
6. Log in a shared sheet the same day.

### Log template (one row per interview)

| Date | Parent (initials) | Child age | Curriculum / country | Pain quotes (verbatim) | What they tried | Would try a prototype? | Referral? |

**Weekly ritual:** Anastasia + Jorge 30 min — cluster pains into themes (cost, consistency, shy child, homework fights, Arabic/English, screen time, “don’t know what’s shaky,” etc.). Product only moves on **repeated** themes (3+ parents).

### Definition of done (discovery phase)

- [ ] ≥15 interviews logged  
- [ ] Top 5 pain themes ranked  
- [ ] Explicit note: does Teen appear in pains, or only younger kids?  
- [ ] 5+ parents willing to try a prototype  

---

## 2. Go-to-market — how to find it (not invent it)

Dima’s point: great product **or** strong GTM. You find GTM by matching **who has the pain** to **where they already gather** and **who they trust**.

### Step A — From interviews, pick a beachhead

After ~10 talks, choose **one** primary:

| Beachhead example | Signal in interviews |
|-------------------|----------------------|
| Expats in Dubai, kids Y1–Y4, English home | Pain: gaps invisible; tutoring expensive; after-school chaos |
| Homeschool / hybrid | Pain: structure without a teacher |
| Tutoring centres as B2B2C | Pain: parents want progress reports |

**Rule:** First market = where you can get 20 users without paid ads.

### Step B — Channels to test (cheap, sequential)

1. **Warm network** — Founding Testers invite (already in `docs/DEPLOY.md`).  
2. **Parent communities** — one post or intro per week; value-first (share a tip, then “looking for 5 parents to interview”).  
3. **School / PTA soft intro** — via a parent advocate, not cold spam.  
4. **Tutoring / learning centres** — pilot: “we help identify shaky skills + calm parent summary.”  
5. **Dima** — after LinkedIn connect + 2–3 interview themes summarised, ask: “Which channel would you try first for this beachhead?”

### Step C — One GTM experiment per fortnight

| Experiment | Metric in 14 days |
|------------|-------------------|
| Invite 20 parents → prototype | ≥8 open the link; ≥5 finish School or Wonder once |
| Tutoring centre intro | 1 meeting booked |
| Community post | ≥5 interview replies |

Kill what doesn’t convert; double what does. That **is** finding GTM.

### Positioning line (until discovery updates it)

> Wondrix helps families at home find quiet learning gaps and grow curiosity — without scary scores — while parents stay in control.

Avoid “Dubai curricula only.” Prefer: **works across school systems; shared core.**

---

## 3. Item 6 — Real educational data & learning outcomes  
### What “do number 6” actually means

You are **not** asking for raw child PII on day one. You want **frameworks and methods**:

| Asset | Why Wondrix needs it |
|-------|----------------------|
| Grade-level expectations / standards | Align School skills & questions |
| Competency / learning objectives | Map mastery levels to real outcomes |
| Rubrics / “what good looks like” | Better explanations & “shaky vs secure” |
| Intervention evidence (“what works”) | Prioritise practice types |
| Anonymised aggregate progress (later) | Prove learning, not just engagement |

Privacy: consent, anonymisation, no exporting identifiable student chat without a formal agreement.

### How to do it — 4 practical paths (start this month)

#### Path A — Standards already public (do first, no partner needed)

**Owner:** Jorge (2–3 evenings)  
**Action:**  
1. Pull public frameworks into a short internal map: TIMSS Grade 4 domains, England NC highlights you already use, UAE MoE / KHDA National Agenda notes from `docs/CURRICULUM_RESEARCH.md`.  
2. Tag each Wondrix `SkillId` with: standard source + grade band + “outcome sentence” (e.g. “Can convert m↔cm”).  
3. Gap list: skills with weak / no clear outcome → feed `docs/SCHOOL_BANK_EXPANSION.md`.

**Done when:** one spreadsheet or markdown table: Skill → outcome → source → # bank items.

#### Path B — Soft partnership with a tutoring provider (highest leverage)

**Owner:** Anastasia (outreach) · Jorge (what we ask for)  
**Who:** small tutoring centres, homework clubs, online tutors in Dubai / your networks (Dima may intro later).  
**Pitch (email / LinkedIn):**

> We’re building a home learning companion that finds silent skill gaps without scary scores. We’re looking for a small pilot with a tutoring provider: we’d align our practice skills to your progression checklist, and you’d get a simple view of what children practised at home. We only need frameworks and anonymised patterns — not named student files at the start.

**Ask for, in order:**  
1. Their **skill / topic checklist** by age (PDF or sheet).  
2. How they decide a child is “ready to move on.”  
3. 1–2 sample (anonymised) progress reports.  
4. Optional later: aggregate % of kids shaky on topic X.

**Offer:** free pilot seats for 5–10 families; co-branded parent tip; your product as homework companion between sessions.

**Done when:** 5 outreaches sent; ≥1 call booked; one checklist mapped into SkillIds.

#### Path C — School or teacher advisory (lighter ask)

**Owner:** Anastasia  
**Ask a teacher / HOY:** “Would you review 10 of our questions for Year X — are they fair and on-level?”  
**Ask:** copy of their medium-term plan topic list (not pupil data).  
**Done when:** one teacher reviewed one skill’s bank.

#### Path D — Formal data later (after trust)

Only after Path B works: DPA / MoU, anonymised exports, IRB-style ethics if needed. **Do not block** product on this.

### Script for the first partner call (20 min)

1. What ages and subjects do you cover?  
2. How do you know a child is stuck?  
3. What does a weekly progress check look like?  
4. Could we map our “shaky / growing / secure” to your language?  
5. Would a calm parent summary between sessions help you?  
6. Next step: share a redacted checklist ↔ we return a mapped skill list.

---

## 4. Teen differentiation (parallel track, not launch-critical)

| Week | Action |
|------|--------|
| 1–2 | In family interviews, ask parents of 13–17: “Does your teen use ChatGPT for school? For what?” |
| 2–3 | 5 short chats with teens (parent present): “When would you open an app instead of ChatGPT?” |
| Decision | If no repeated reason → **launch focus 5–12**; Teen stays experimental. If career discovery resonates → 1-page concept (no big build yet): “career companion that remembers you,” then smoke-test with 5 teens. |

---

## 5. Suggested calendar (next 4 weeks)

| Week | Anastasia | Jorge |
|------|-----------|--------|
| **1** | LinkedIn → Dima; hide-Arabic confirmed; book 5 family interviews; 5 tutoring outreaches drafted | Hide AR toggle; Skill→outcome table started; Little/Explorer/Teen diff one-pager in repo or Notion |
| **2** | 5 more interviews; log + first theme cluster; 1 tutoring call | Map partner checklist if any; bank expansion for top pain skill |
| **3** | 5 more interviews; pick beachhead + first GTM experiment | Ship English-first build to testers; instrument “opened / finished session” |
| **4** | Review metrics with Jorge; message Dima with 5 themes + ask GTM advice | Teen go/no-go note; curriculum picker copy = market-adaptable |

---

## 6. Success criteria (end of 4 weeks)

- [ ] Arabic hidden; English-only UX  
- [ ] ≥15 family pain interviews logged  
- [ ] Beachhead segment written in one sentence  
- [ ] One GTM experiment run with numbers  
- [ ] Skill→outcome map for current School skills  
- [ ] ≥1 education-provider conversation (or documented 5 attempts)  
- [ ] Written decision: Teen in / out of first GTM push  

---

## What not to do yet

- Rebuild the product around career orientation before Teen validation  
- Promise “we have proprietary learning science” without Path A/B evidence  
- Expand Arabic or new curricula before English + beachhead work  
- Ask schools for named student databases on first contact  
