# School question bank — expansion plan for Jorge

**Owner:** Jorge (draft EN + AR bank) · Anastasia (product / age fit) · native speaker (AR check)  
**Source of truth today:** `src/lib/question-bank.ts` (~99 items, ~4–5 per skill)  
**Related:** `docs/CURRICULUM_RESEARCH.md`, `docs/QUESTION_BANK_REVIEW.md`, `docs/NEXT_STAGE_NOTES.md` §9–10

---

## 1. What we have now (honest snapshot)

| Band (UI / grade) | Default skills | Bank depth | Fit for mode |
|---|---|---|---|
| **Little** (Y1–2, ages ~5–7) | living-things, measure-length, add-within-100 | ~5 each | Picture answers exist in UI, but stems are still **text-first**; few true count/compare-with-picture items |
| **Explorer** (Y3–4) | measure, halves, living, day-night, multiply, materials, habitats… | ~5 each | Usable, but sessions feel short / repeaty |
| **Teen** (Y5+) | fractions → algebra → cells / energy / genetics… | ~4–5 each | Thin for older learners; many skills only 4 items |

**Hard limits today**
- ~**5 questions per skill** → after one practice session (`PRACTICE_SESSION_LIMIT`) the skill feels “done”.
- **English stems on screen** (Arabic UI wraps the shell; bank AR not real yet).
- **Little / picture-first** is UI + icons, not a dedicated Y1–2 picture bank (counting blocks, fraction bars, ruler marks).
- Treasure hunt reuses the same radar/practice bank — no Little-only “picture stem” set.

---

## 2. Target depth (same skills first, then widen)

Goal from next-stage notes: **fewer skills, 15–20 solid items each** (not 40 thin skills).

| Phase | Per skill | Skills in focus | Approx. new items |
|---|---|---|---|
| **A — Depth** | 15 EN | Top skills for Little + Explorer (see §3) | ~80–100 |
| **B — Arabic** | Same IDs, AR stems + choices | Phase A set | Parallel AR strings |
| **C — Picture stems (Little)** | 8–12 picture-led items | living-things, measure-length, halves-quarters, add-within-100 | ~40 |
| **D — Teen stretch** | 15 each | algebra-intro, equations-linear, cells-micro, energy-electricity, chemical-reactions | ~50 |

Do **not** add many new `SkillId`s until Phase A is green.

---

## 3. Expand by age (what to write first)

### Little (Y1–2) — must feel like pictures + voice

**Keep / deepen**
1. `living-things` — living vs not, plants/animals (Dubai-familiar: camel, palm, falcon)
2. `measure-length` — pencil vs trip units; **ruler start/end** with distinct numeric answers
3. `add-within-100` — small sums, number bonds to 10/20
4. `halves-quarters` — sandwich / pizza equal parts (already partly there)

**Missing for Little**
- Items where the **stem is a picture or diagram** (not only answer icons)
- Counting / “how many” with arrays of dots or blocks
- Zero “trick” distractors that need reading long clauses

**Authoring rules (Little)**
- Stem ≤ ~12 words; one idea
- Exactly 3 choices (+ optional “I don’t know”)
- Distractors = real misconceptions, not silly jokes
- Prefer answers that icons or numbers can show without reading

### Explorer (Y3–4) — school-real, still short

**Deepen first**
1. `measure-length` — m↔cm, km walks (fix duplicate-looking choices — see §5)
2. `day-night` / `materials` / `habitats`
3. `multiply-basics` (Y4)
4. `shapes-angles`

**Missing**
- Multi-step but still one-screen (two facts max)
- Local context (AED, Dubai park, metro) where it helps, not tourist filler

### Teen (Y5–11+) — precision + “why it matters”

**Deepen first** (currently only 4–5 items)
1. `fractions-compare`, `percentages`
2. `forces-motion`, `solar-system`
3. `algebra-intro` → `equations-linear`
4. `cells-micro`, `energy-electricity`, `chemical-reactions`, `genetics-intro`

**Missing**
- Worked-misconception distractors (e.g. confusing mass/weight, solar vs battery)
- Short data table / one graph read for `stats-data`
- No need for essay stems — keep MCQ + “I don’t know”

---

## 4. Workflow for Jorge

1. **Pick skill** from Phase A list (start: `measure-length`, `living-things`, `add-within-100`, `halves-quarters`).
2. **Draft 10 new EN items** in the same `q({...})` shape as `question-bank.ts` (grades array, 3 choices, explainCorrect / explainWrong).
3. **Self-check**
   - Correct index right; distractors plausible
   - Grades match `fromGrade` / curriculum research
   - No two items share the **same choice set** unless intentional
   - For measure items with units: numeric answers must stay **visually distinct** (UI shows number tiles)
4. **PR** with updated `docs/QUESTION_BANK_REVIEW.md` slice (or script regen).
5. **Arabic pass** (Phase B): mirror IDs; native speaker edits tone; keep School note honest until AR is live on screen.
6. Anastasia spot-checks Little feel on phone (picture answers + spoken stem).

---

## 5. Bugs / product notes tied to the bank (Nov 2026)

- **Measure-length “repeating answers”:** UI was mapping every `N cm` choice to the same ruler icon. Fix: numeric answers render as **number tiles**. Authoring should still vary numbers so sessions don’t feel copy-paste.
- **Practice end copy:** short spoken line — “Great job for today! Come back tomorrow for a new set of questions.”
- **Treasure hunt prize:** finished Little radar shows a **treasure chest** + spoken “You found the treasure!”

---

## 6. Definition of done (Phase A)

- [ ] Each Phase A skill has **≥15** EN items with grade tags
- [ ] Little path can run treasure + 2 practice stops without repeating the same stem in one day
- [ ] Review sheet updated; unit test that options shuffle still green
- [ ] No new skills until those counts are met

---

## 7. Out of scope for this plan

- Full School dashboard / homework upload (`SCHOOL_DASHBOARD_PLAN.md`) — after Founding Tester week
- Replacing AI explanations (grading stays local; explain can stay AI)
- Inventing a second parallel bank per curriculum (US vs UK) — stay on shared TIMSS core
