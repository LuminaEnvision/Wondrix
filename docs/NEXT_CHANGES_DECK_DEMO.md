# What you change next — mentor plan + Jorge’s review

**Yours to do.** Jorge reviewed the deck, the website, and the mentor plan and agreed. His notes are the brief. The work below is yours: app, website, deck, and demo.

**Sources:** mentor plan with Dima (`docs/NEXT_ACTIONS_MENTOR_DIMA.md`) and Jorge’s review (Dec 2026).  
Nothing in this list is built yet.

Use this before the championship submission. Judges may open the live app, so the deck, the website, and the demo must describe what the app does today.

---

## 1. App — you change this before the demo

| You change | Why |
|------------|-----|
| Hide the Arabic switch on setup and in the header. Keep the Arabic strings in the code. | Mentor decision. The public website is already English-only. The app still shows the language toggle. |
| Do not add School questions before the demo. | A thin bank is safer than a rushed one. In the video, use **Halves and quarters** with a **Year 3** child. That skill has 6 questions in Year 3. Year 4 has only 4, so the session would end early on camera. |
| After interviews, expand only the skill parents mention most. | The mentor plan said expand the bank in week 2. Hold that until after the demo, and only for a pain that shows up more than once. |
| Count sessions opened and sessions finished. No chat text, no child names, no answers. | Enough to say families used it. Not a record of what they said. |
| Age-mode paragraphs are written in [`docs/AGE_MODES.md`](./AGE_MODES.md). | Use them in the deck. Teen stays visible and gets the least build effort. The picker still says 5–7, 8–10, and 11–17. |
| Make a skill → outcome → source table for the skills you already have. | Public standards only (TIMSS, England, UAE notes already in the repo). No new questions. |

Leave the curriculum picker as it is in the product. In the deck and in interviews, call it a setting for different school systems, not a Dubai-only product.

---

## 2. App — you do not change yet

- No career-orientation build for teens. Ask parents of 13–17 whether their teen already uses ChatGPT, and for what. If that pain does not repeat, the first market is ages **5–12**. Teen stays in the app, off the poster for now.
- No emails, push alerts, or weekly parent mail. The parent view is an in-app summary on this device.
- No claim that one memory follows the child across every chat. Past Wonder chats can be reopened and continued. That is the whole memory story for now.
- No Arabic writing work, and no new curricula, until English and the first parent segment are clear.
- No ask to schools for named student records.

---

## 3. Website — copy now in the app

English and Arabic website keys use the same English text in `src/lib/i18n/en.ts` and `src/lib/i18n/ar.ts`.

| Line | On the site |
|------|-------------|
| Wonder | Keeps past chats you can reopen and continue. |
| Parent | Parents see a summary of topics and safety redirects. |
| Ages | Starting with ages 5–12. |
| Footer | Participant in the Create AI Agents Championship. |

The footer and Terms say “participant.” They do not say the product was built with Dubai Chamber of Digital Economy. The Chamber name is only the image label on the logo.

Roadmap cards stay: families first, then schools, then more markets. The schools card says the next step is to ask. It does not say schools already share assessment data. Teen and career discovery stay off this page.

---

## 4. Pitch deck — you edit this before you submit

The owl stays on the **cover** and the **last slide** only.

### Replace promises the app does not keep

| If the slide says | You write |
|-------------------|-----------|
| Alerts the parent / sends weekly summaries / emails | Parents see a summary of topics and safety redirects. |
| Remembers past conversations and builds the story over time | Keeps past chats you can reopen and continue. |
| Ages 5–17, or Teen career paths as a feature | Starting with ages 5–12. Teen stays in the app, off the poster for now. |

### Add one slide: “How the agent works + evidence”

Four beats, in this order:

1. Reads progress (grade, practice, parent or teacher note).
2. Picks what to practice.
3. Explains with voice and pictures.
4. Protects the child and shows the parent a summary.

Numbers, only if the **live** app is on `z-ai/glm-5.3-flash` (OpenRouter). That is the model in `docs/MODEL_TEST_RESULTS.md` (10 Nov 2026, 10 models): **99% of checks, 0 safety misses, about 2 seconds typical answer.** The repo default in `.env.example` is still the older free model `glm-4.5-flash`. Before this slide is final, check the Vercel env is `OPENROUTER_MODEL=z-ai/glm-5.3-flash`. If production is still 4.5, leave the 99% line off. The matching numbers are in `docs/MODEL_TEST_RESULTS.md` and `docs/DEV_CHANGELOG.md`.

### Add a last slide: “Our ask”

- Pilot partners: schools and tutoring centres.
- Mentors.
- Funding for a **90-day pilot**.
- QR code and link to the app.

### Other lines you add

- **Price, marked as a guess:** around AED 49 per month per family, to validate. Not a launched price.
- **Why not ChatGPT or Khanmigo:** built for kids, safe, a parent view, aligned to school topics.
- Keep the sources for **40–47%** and **406,563** in the speaker notes, in case a judge asks where the figures came from.

### Say this, not “Dubai only”

Works across school systems, one shared core. First families are who you can reach without ads. Schools come second.

---

## 5. Demo — what you show and what you say

Record on a production build, not `npm run dev`. Fresh profile. Voice on. Mic allowed.

**Profile for the take:** Year 3 child. Skill on camera: **Halves and quarters** (6 questions). Do not use Year 4 for that skill.

**Order** (shorter than the old 3-minute script in `docs/DEMO_SCRIPT.md`):

1. **Wonder by voice.** Child asks. An animated scene plays (water, magnets, moon, or the burrow). Say: “The child talks. Wondrix answers in voice and draws the idea.”
2. **School, one wrong answer.** Calm card, no score, no red X lecture. Say: “A wrong answer is information. The agent explains and keeps going. I don’t know is allowed.”
3. **Parent summary.** Topics and any safety redirect. Say: “The parent sees this in the app. We do not email it, and we do not send alerts yet.”

**Say once, early:**

> Starting with ages 5–12. We are checking whether teens need something ChatGPT does not already give them.

**Do not say:** weekly email, alerts, “it remembers your whole childhood,” official Chamber partnership, or “we already measure learning outcomes.”

**If they ask “is this a real agent?”** point at the loop, not the chat bubble: it read the year and the skill, chose the next question, explained the miss, and the parent screen changed because of that session.

Owl on screen is fine inside the product. Do not add extra owl slides around the recording.

---

## 6. If you get another mentor session

Ask only these:

1. How do we show real agent autonomy in a demo, not just a chat?
2. What do judges weigh more: measured safety, or learning outcomes?
3. How would you validate learning outcomes in a 90-day pilot?
4. What is the first step to talk to schools, or to KHDA?

Bring three things, not the whole deck: the agent-loop slide, the parent-summary screenshot, and the top pain themes once interviews exist. Until then, bring the interview question and the ask slide.

---

## 7. Your next 4 weeks

| Week | You do |
|------|--------|
| 1 | Hide Arabic in the app. Edit the website lines in section 3. Edit the deck in section 4, using [`docs/AGE_MODES.md`](./AGE_MODES.md). LinkedIn to Dima. Book 5 family interviews. Draft 5 tutoring notes. Start the skill → outcome → source table. |
| 2 | 5 more interviews. First theme cluster. One tutoring call if a reply comes. No question-bank expansion. Map a partner checklist only if someone sends one. |
| 3 | 5 more interviews. Pick one beachhead. One small go-to-market test. Record the demo in section 5. Count sessions opened and finished only. |
| 4 | Look at those counts. Message Dima with the themes and one channel question. Write the Teen decision: in or out of the first push. Deck line on curriculum = many school systems. |

**Interviews.** Pain first, no pitch for 10 minutes. Question: “What are your biggest pain points when it comes to your children’s tutoring or after-school education?”

**Where to look:** Dubai Mums, Expat Woman, Mumsnet, r/Parenting, r/homeschool, Brazilian homeschool and bilingual-school parent groups, Founding Testers, school WhatsApp groups, and friends of friends. English is enough.

**Done when:** Arabic is hidden, the website and deck match sections 3 and 4, the demo is recorded, 15 interviews are logged, one beachhead sentence exists, one go-to-market test has numbers, the skill table exists, at least one education provider replied or five asks are logged, and Teen is explicitly in or out of the first story.
