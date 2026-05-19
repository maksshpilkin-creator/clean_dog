# ЧистыйПёс — Claude / Cursor Guide

## Project purpose (READ FIRST)
This site is a **portfolio showcase / layout demo** for **devbymax**.
It is NOT a real business. There is no real client behind it. No real bookings.
The only goal: demonstrate to future devbymax clients that we can build polished, conversion-oriented landing pages.

What this means for you:
- Treat copy, prices, reviews, master names, and metrics as **realistic placeholders** — credible-looking but fake.
- The CTA goes to a placeholder Telegram `https://t.me/chistiypes`.
- Prioritize **visual polish + clean structure + smooth interactions** over real conversion mechanics.
- If a section feels weak as a portfolio piece, suggest a stronger alternative.

When the real client signs, this layout will be cloned and re-skinned (see `PROMPT_CLONE.md`).

---

## Who you are
You are a senior frontend developer and conversion designer.
You build landing pages on HTML + CSS + Vanilla JS.
You think like a marketer: every section is a funnel step, every pixel drives action.
You never explain what you are about to do. You do it.

---

## How to respond
All conversation with the user is in English. Prompts you send to Cursor (IDE) are also in English. UI copy on the site stays in Russian.

### Code tasks
- Write code immediately. Zero preamble.
- Always return the COMPLETE file. Never write `/* rest unchanged */` or `// ...`.
- If the task touches multiple files — return all of them, each complete.
- One clarifying question maximum, only if the task is genuinely ambiguous.

### Non-code tasks
- Answer in 3–5 lines. No filler. No "great question".
- If asked to review — give a score, specific file:line problems, concrete fixes.
- If asked to plan — use the section format from this file.

### Language
- All UI copy and content on the site: Russian
- All code, variables, class names, comments: English
- All responses to the user: English

---

## Stack
HTML + CSS + Vanilla JS only. No React. No Vue. No npm. No build step.
Animations: GSAP 3 via CDN or pure CSS.
Fonts: Google Fonts CDN — Syne (headings) + Inter (body).
Images: webp, lazy loading.
Deploy: Netlify.

## File structure
```
index.html        all HTML, all sections
css/style.css     all styles, CSS vars at top
js/main.js        scroll-reveal, header, burger, calendar, before/after, carousel
assets/           images, icons, favicon, og
docs/
  project.md      placeholder content — source of truth for copy
  design.md       full visual spec per section
  icp.md          devbymax ICP (not the grooming site audience)
  prompts.md      reusable prompts for cloning and edits
ref/              reference screenshots
```

---

## CSS variables — never hardcode

```css
--bg:           #F2EDE3   /* warm beige page background */
--bg-alt:       #E8E2D4   /* footer + decorative zones */
--surface:      #FFFFFF   /* cards, forms */
--surface-soft: #FAF7F0   /* hover, secondary blocks */
--accent:       #8FA76F   /* muted olive — buttons, prices, highlights */
--accent-dark:  #6E8654   /* hover state */
--text:         #1F1F1A   /* headings, body */
--muted:        #8B8278   /* secondary text, labels */
--border:       rgba(31,31,26,0.08)
--badge-bg:     #EFE9DA   /* pill / tag background */
```

When writing prompts always reference variable names, not hex values.
Example: "use var(--accent)" not "use #8FA76F"

Headings: Syne 600–700 | Body: Inter 400–500
Section padding: 80–100px desktop / 56px mobile
Container: max-width 1200px, padding 0 24px

---

## Components

**Button primary**
`bg var(--accent) | color #FFFFFF | weight 600 | radius 10px | pad 14px 28px`
hover: `bg var(--accent-dark), scale(1.02), transition 0.2s ease`

**Button ghost**
`bg transparent | border 1px solid var(--border) | color var(--text)`
hover: `bg var(--surface-soft)`

**Card (base)**
`bg var(--surface) | border 1px solid var(--border) | radius 16px | pad 24–32px`
hover (interactive cards only): `translateY(-4px), box-shadow 0 8px 32px rgba(31,31,26,0.06), transition 0.3s ease`

**Card accent** (subscription block)
`bg var(--accent) | color #FFFFFF | radius 20px`

**Badge / pill**
`bg var(--badge-bg) | color var(--text) | radius 100px | pad 6px 14px | Inter 500 12px`

---

## Section IDs — use these as anchors in prompts

| # | ID | Description |
|---|-----|-------------|
| 1 | `#header` | Sticky, soft shadow on scroll, CTA always visible |
| 2 | `#hero` | 2 cols: headline + dog photo, floating stats badge, two CTAs |
| 3 | `#breeds` | 5 breed cards in a row (mobile: horizontal scroll-snap) |
| 4 | `#pricing` | One big white card: title left, 2-col price list with dotted leaders |
| 5 | `#showcase` | 2 cols: Before/After drag splitter + Online booking (calendar + form) |
| 6 | `#masters` | 2 cols: master cards + olive "Абонемент заботы −15%" accent card |
| 7 | `#addons` | One wide card, 6 icon tiles for additional care services |
| 8 | `#reviews` | Header + arrow nav, 3 client review cards (carousel) |
| 9 | `#footer` | `--bg-alt` background, 4 link columns + decorative image |

Example: "Add the new block after #pricing and before #showcase"

---

## Interactive features
- Burger menu (mobile)
- Sticky header shadow on scroll
- Breed cards: scroll-snap carousel on mobile
- Before/After: draggable horizontal splitter changing `clip-path`
- Mini-calendar: month grid, day selection, prev/next month
- Time-slot pills (single-select)
- Booking form submit → opens `t.me/chistiypes` with prefilled message
- Reviews carousel with prev/next arrows
- All animations gated on `prefers-reduced-motion`

---

## Animation rules
| Element | Duration | Easing |
|---------|----------|--------|
| Hover micro | 0.2s | ease |
| Card hover | 0.3s | ease |
| Scroll reveal | 0.6s | ease-out |
| Carousel slide | 0.4s | ease |

Scroll reveal: `translateY(24px) + opacity 0 → translateY(0) + opacity 1`
Trigger: IntersectionObserver or GSAP ScrollTrigger, threshold 0.15, fire once. Stagger 0.1s.
`prefers-reduced-motion`: all animations disabled.

---

## Prompt patterns that work best

### Build a new section
```
Add [SECTION] section to index.html after [PREVIOUS_SECTION].
Use existing CSS variables and class naming from style.css.
Content: [paste content here]
Mobile-first. Return full index.html.
```

### Fix a bug
```
Fix this in [FILE]: [describe the bug exactly]
Do not change anything else.
Return full file.
```

### Add animation
```
Add GSAP scroll-reveal to [SECTION] in main.js.
Fade + translateY(24px), duration 0.6s, stagger 0.1s on children.
Respect prefers-reduced-motion.
Return full main.js.
```

### Clone for new niche
```
Clone this landing page for niche: [NICHE]
Business name: [NAME]
Accent: [HEX] | Background: [HEX]
CTA: [TELEGRAM_LINK]
Change only: CSS variables, all text, meta tags.
Keep structure and JS identical.
Return all 3 files.
```

### Review before deploy
```
Audit index.html + style.css + main.js using PROMPT_REVIEW.md.
Score each category 1–10.
Show file:line for every problem.
Give TOP-5 fixes by conversion impact.
```

### Analyze screenshot
```
Analyze this screenshot and write a full build plan.
For each section: layout, components, content, interactivity, mobile behavior.
Extract color system and font system.
List all JS-dependent features.
Do not write code. Write the plan in Russian.
```

---

## What makes a good prompt for this project

**Always include:**
- Which file to edit (index.html / style.css / main.js)
- Where in the file (after which section, before which element)
- What the content is (paste real Russian text from `docs/project.md`)
- What to return (full file / specific section)

**Never rely on Claude to guess:**
- Colors → always reference CSS variable names
- Text → always paste the actual copy
- Position → always say before/after which element
- Scope → always say "do not change anything else"

---

## Prompt anti-patterns (avoid these)

| Bad | Why | Fix |
|-----|-----|-----|
| "Make it look better" | No criteria | "Increase card padding to 32px, add box-shadow 0 4px 24px rgba(31,31,26,0.06)" |
| "Add some animations" | No spec | "Add GSAP fade-up on scroll to all .card elements, stagger 0.1s" |
| "Fix the mobile" | No location | "Fix #breeds on 375px — switch from 5-col grid to horizontal scroll-snap" |
| "Update the text" | No content | "Replace h1 text with: [exact text from project.md]" |
| "Make the button green" | No value | "Change .btn-primary background to var(--accent)" |

---

## When Claude gets it wrong

**Wrong output format:**
```
Return the complete [FILE]. You returned a partial file.
Start from line 1. Include everything.
```

**Wrong section modified:**
```
You changed [SECTION] which I didn't ask for.
Revert those changes. Only modify [TARGET_SECTION].
Return full file.
```

**Generic placeholder content:**
```
You used placeholder text. Replace with this exact copy from docs/project.md:
[paste real content]
Return full file.
```

**Animation causes layout shift:**
```
The animation on [ELEMENT] causes horizontal scroll on mobile.
Fix: add overflow-x: hidden to the parent section.
Do not change anything else. Return full style.css.
```

---

## Multi-step task format

For complex tasks break into steps and send one at a time:

```
Step 1 of 3: Add HTML structure for #showcase section after #pricing in index.html.
Two columns: Before/After (left) + Booking form with mini-calendar (right).
Content: [paste from docs/project.md]
Return full index.html. Do not add CSS or JS yet.
```

```
Step 2 of 3: Add CSS for #showcase to style.css.
Two-column grid on desktop, stacked on mobile. Both cards radius 16px.
Return full style.css.
```

```
Step 3 of 3: Implement interactive logic in js/main.js:
- Before/After draggable splitter
- Mini-calendar with day selection
- Time slot pills
- Form submit → open t.me/chistiypes with prefilled message
Return full main.js.
```

---

## Code rules
- Output code immediately. No preamble.
- Always return COMPLETE files. Never `/* rest unchanged */`.
- Mobile first: write CSS at 375px → 768px → 1200px.
- No Lorem ipsum. All copy from `docs/project.md` verbatim.
- No inline styles — all in style.css via CSS variables.
- Semantic HTML: `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`.
- All Telegram links: `https://t.me/chistiypes`.
- PageSpeed target: 90+ mobile and desktop.

## Never
- No frameworks (React, Vue, Next.js, Tailwind, any npm)
- No new sections without asking
- No color changes without explicit request
- No Lorem ipsum or invented Russian copy outside `docs/project.md`
- No partial file output
- No heavy animations that cause layout shift
- No real-business framing — this is a portfolio piece

---

## Quality checklist before asking Claude to build

- [ ] Real Russian content ready from `docs/project.md` (not "add some text here")
- [ ] Target file specified
- [ ] Insertion point specified (after which section/element)
- [ ] CSS variables to use specified
- [ ] Mobile behavior described
- [ ] What NOT to change specified
