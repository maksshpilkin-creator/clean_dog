# Reusable Prompts — devbymax

## Add a new section
"Add [SECTION_NAME] section to index.html after [PREVIOUS_SECTION].
Use existing CSS variables and class naming conventions.
Content: [CONTENT].
Mobile-first. Return full index.html."

Valid section IDs: `#header`, `#hero`, `#breeds`, `#pricing`, `#showcase`, `#masters`, `#addons`, `#reviews`, `#footer`.

## Fix a bug
"Fix this issue in [FILE]: [DESCRIBE_BUG].
Do not change anything else.
Return full file."

## Add animation
"Add GSAP scroll-reveal animation to [SECTION] in js/main.js.
Fade in + translateY(24px), duration 0.6s, stagger 0.1s on child elements.
Respect prefers-reduced-motion.
Return full main.js."

## Clone for new niche
"Clone this landing page for a new niche: [NICHE].
Business name: [NAME]
Accent color: [HEX]
Background: [HEX] (light or dark)
CTA: [TELEGRAM_LINK]
Keep all structure and JS identical.
Change only: CSS variables, all text content, meta tags.
Return all 3 files: index.html, css/style.css, js/main.js."

## Review before deploy
"Read PROMPT_REVIEW.md and audit current index.html + style.css + main.js.
Score each category. Show file:line for problems.
Give TOP-5 fixes by conversion impact."

## Build a specific block (use when adding interactivity)

### Before/After splitter
"In #showcase block A, implement the horizontal Before/After splitter:
- two stacked images (before, after) inside a relative container
- draggable vertical handle changing the after-image clip-path inset
- works with mouse + touch
- gated on prefers-reduced-motion: at minimum still draggable, no animated entrance
Return full main.js + relevant CSS in style.css."

### Mini-calendar
"In #showcase block B, implement the booking mini-calendar in js/main.js:
- render current month grid (May 2026 default)
- prev/next month navigation
- click a day to select (visually highlight with --accent)
- past days disabled
- on day select + time slot select, enable the submit button
- submit opens https://t.me/chistiypes with prefilled message containing: name, phone, service, date, time
Return full main.js."

### Reviews carousel
"In #reviews, implement carousel with prev/next arrows in js/main.js:
- translateX on a flex track, 1 card per step on mobile, 3 visible on desktop
- arrows disabled at start/end
- swipe on touch
Return full main.js."
