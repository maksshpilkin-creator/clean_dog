# Prompts — ЧистыйПёс step-by-step redesign

Copy-paste each block into Cursor in order. Run, review, then move to the next.
All prompts assume the new structure from `CLAUDE.md`, `docs/project.md`, and `docs/design.md`.

---

## STEP 1 — Scaffold (foundation)

```
Step 1 of 12: Scaffold the new ЧистыйПёс site from scratch.

Wipe current contents of index.html, css/style.css, js/main.js and replace with the new foundation. Read docs/project.md, docs/design.md, and CLAUDE.md before writing — they are the source of truth for tokens, copy, and section structure.

=== index.html ===
- <html lang="ru">, full <head> with:
  - <title>ЧистыйПёс — Груминг собак и кошек в Москве</title>
  - meta description from docs/project.md
  - viewport, charset, favicon (assets/favicon.svg)
  - Open Graph: title, description, image (assets/og.jpg), type=website
  - Google Fonts CDN: Syne (600,700) + Inter (400,500,600), display=swap
  - GSAP 3 CDN + ScrollTrigger plugin (defer)
  - <link rel="stylesheet" href="css/style.css">
- <body> contains:
  - <header id="header"> — empty placeholder
  - <main> with empty <section> placeholders, in order, each with the correct id and an HTML comment marking what goes there:
    #hero, #breeds, #pricing, #showcase, #masters, #addons, #reviews
  - <footer id="footer"> — empty placeholder
  - <script src="js/main.js" defer></script>

=== css/style.css ===
- :root with the full token set from CLAUDE.md
- Modern minimal CSS reset
- Base typography per docs/design.md:
  - body: Inter 400 16px / line-height 1.65 / color var(--text) / background var(--bg)
  - h1, h2, h3: Syne, with the scale from docs/design.md
- .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
- Reusable utility classes:
  - .btn-primary, .btn-ghost (with hover states)
  - .card (base), .badge (pill)
  - .section-label (kicker above H2)
- Section padding: 100px vertical desktop, 56px mobile
- Mobile-first media queries (min-width: 768px, min-width: 1200px)
- .reveal { opacity: 0; transform: translateY(24px); transition: 0.6s ease-out } + .reveal.is-visible { opacity: 1; transform: none }
- @media (prefers-reduced-motion: reduce) — disable all transforms/transitions

=== js/main.js ===
- IIFE wrapping everything, no globals
- prefersReducedMotion check
- Sticky header shadow: .is-scrolled on #header when scrollY > 20
- IntersectionObserver scroll-reveal helper (threshold 0.15, once)
- Stub init on DOMContentLoaded

DO NOT add any section content yet.
DO NOT use any colors outside the CSS variables.
Return all 3 files complete.
```

---

## STEP 2 — #header

```
Step 2 of 12: Build the #header section.

In index.html replace the empty <header id="header"> with:
- .container row, flex space-between, align-items center, padding-block 16px
- Left: logo (inline SVG paw icon in a circle filled with var(--accent)) + brand text "ЧистыйПёс" (Syne 600 18px)
- Center (desktop only): nav with links — Услуги, Цены, Запись, Мастера, Отзывы
  - hrefs: #breeds, #pricing, #showcase, #masters, #reviews
- Right: phone placeholder "+7 (495) 000-00-00" (Inter 14px, var(--muted), hide on mobile) + .btn-primary "Записаться" linking to https://t.me/chistiypes
- Mobile (<768px): hide nav + phone, show burger button (3-line SVG)
- Burger toggles a full-screen overlay <nav class="mobile-menu"> with the same links + CTA, slides in from right

In css/style.css add styles for:
- #header sticky top:0, background var(--surface), z-index 50
- #header.is-scrolled: box-shadow 0 2px 12px rgba(31,31,26,0.04)
- .mobile-menu: position fixed inset:0, background var(--surface), transform translateX(100%), transition 0.3s ease; .is-open → translateX(0)
- Tap-zones >= 44×44px

In js/main.js add:
- Burger click → toggle .is-open on .mobile-menu and aria-expanded on the burger
- Click on a link inside .mobile-menu → close
- Esc key → close
- Trap focus inside menu when open

Do not modify other sections. Return all 3 files.
```

---

## STEP 3 — #hero

```
Step 3 of 12: Build the #hero section.

In index.html replace the empty <section id="hero"> with content from docs/project.md (Hero block):
- .container with two-column grid (60/40 desktop, single col mobile)
- Left column:
  - .badge "🐾 ГРУМИНГ В МОСКВЕ"
  - <h1> "Красота, комфорт и забота для вашего <span class="accent-word">любимца</span>" (Syne 700 56–72px)
  - Sub paragraph (Inter 17px var(--muted))
  - Two checks (✓ icons) inline list
  - Two CTAs: .btn-primary "Записать питомца →" (→ t.me/chistiypes) and .btn-ghost "Смотреть услуги ↓" (→ #breeds)
- Right column:
  - Hero image <img src="assets/hero-poodle.webp" alt="Пудель после груминга" loading="eager" width="600" height="750">
  - Floating mini-card absolute-positioned bottom-left of the image: ⭐ 4.9 + "более 500 счастливых клиентов" (white card, radius 12px, padding 12px 16px, shadow)

In css/style.css:
- .hero { padding-block: 64px 80px; }
- .accent-word { color: var(--accent); }
- Two-col grid 1.5fr 1fr, gap 48px, align-items center
- Mobile: single column, image below text, CTAs full-width stacked
- Floating card uses position absolute with parent set position:relative

In js/main.js add hero parallax:
- On scroll, translate hero image Y from 0 to -40px (cap at -40)
- Use requestAnimationFrame, no scroll listeners on every event
- Skip if prefersReducedMotion

If assets/hero-poodle.webp doesn't exist, use a CSS gradient placeholder (linear-gradient bg from var(--surface-soft) to var(--badge-bg)) at the same dimensions and add a TODO comment.

Do not modify other sections. Return all 3 files.
```

---

## STEP 4 — #footer

```
Step 4 of 12: Build the #footer section.

In index.html replace the empty <footer id="footer"> with content from docs/project.md (Footer):
- background var(--bg-alt), padding 64px 0 32px
- .container with grid 4 columns (desktop) + a 5th decorative zone:
  - Col 1: brand "ЧистыйПёс" + tagline "Груминг собак и кошек в Москве" + 3 social icon links (Telegram, Instagram, VK)
  - Col 2: "Меню" — Услуги, Цены, Запись, Мастера, Отзывы (anchor links)
  - Col 3: "Информация" — Прайс, Адрес, Часы работы, Политика конфиденциальности
  - Col 4: "Контакты" — @chistiypes, address placeholder, hours placeholder
  - Col 5: decorative <img src="assets/footer-decor.webp" alt="" aria-hidden="true">
- Bottom line: "© 2026 ЧистыйПёс · Сделано devbymax" centered, padding-top 32px, border-top 1px solid var(--border)
- Mobile: columns stacked, decorative image hidden via display:none

If assets/footer-decor.webp doesn't exist, use a soft beige rectangle placeholder and add a TODO comment.

Do not modify other sections. Return index.html + style.css.
```

---

## STEP 5 — #breeds

```
Step 5 of 12: Build the #breeds section ("Услуги по породам").

In index.html replace the empty <section id="breeds"> with content from docs/project.md:
- .container with .section-label "Услуги по породам" + <h2> + sub-paragraph
- Grid of 5 .breed-card elements (gap 16px, equal width on desktop)
- Each .breed-card:
  - <img class="breed-photo" src="assets/breeds/[slug].webp" alt="[breed]" loading="lazy" width="120" height="120">
  - <h3> breed name (Syne 600 16px, centered)
  - price line (Inter 500 13px, var(--accent), centered)
- Below the grid: small note "для крупных и нестандартных пород действует индивидуальный расчёт" (Inter 13px var(--muted), centered)

Breeds (from docs/project.md):
- Йоркширский терьер — yorkie
- Шпиц — spitz
- Мальтезе — maltese
- Кокер-спаниель — cocker
- Пудель — poodle

In css/style.css:
- .breed-card: bg var(--surface), border 1px solid var(--border), radius 16px, padding 16px, text-align center, transition 0.3s ease
- hover: translateY(-4px), box-shadow 0 8px 32px rgba(31,31,26,0.06)
- .breed-photo: width 120px, height 120px, border-radius 50%, object-fit cover, margin-inline auto, margin-bottom 12px
- Mobile (<768px): convert grid into horizontal scroll-snap carousel:
  - .breeds-grid { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; padding-inline: 24px; margin-inline: -24px; scrollbar-width: none; }
  - .breed-card { flex: 0 0 70%; scroll-snap-align: center; }

If breed images don't exist, use solid color placeholders (var(--surface-soft) circle) and add TODO comments.

Add .reveal class to all breed cards for scroll-reveal pickup.
Do not modify other sections. Return index.html + style.css.
```

---

## STEP 6 — #pricing

```
Step 6 of 12: Build the #pricing section ("Популярные услуги и цены").

In index.html replace the empty <section id="pricing"> with content from docs/project.md:
- .container with one large .pricing-card (white, padding 40px, radius 20px, border 1px solid var(--border))
- Inside: two-column grid 1fr 2fr, gap 48px:
  - Left: <h2> "Популярные услуги и цены" + sub
  - Right: two-column grid of .price-row items (gap-x 32px, gap-y 16px)
- Each .price-row:
  - .price-name (left)
  - .price-leader (flex-grow spacer with border-bottom: 1px dotted var(--border))
  - .price-value (right, Syne 700 16px, color var(--accent))
- Below the right column: .btn-ghost "Уточнить цену в Telegram →" linking to https://t.me/chistiypes

Prices (from docs/project.md):
- Стрижка модельная — от 1 500 ₽
- Купание и сушка — от 800 ₽
- Экспресс-мытьё лап — от 400 ₽
- Педикюр (стрижка когтей) — от 400 ₽
- Чистка ушей — от 300 ₽
- Тримминг — от 2 200 ₽
- Распутывание колтунов — от 600 ₽
- Комплекс (стрижка + купание + педикюр + уши) — от 2 500 ₽

In css/style.css:
- .price-row: display flex, align-items baseline, gap 12px, padding-block 8px
- hover: background var(--surface-soft), border-radius 6px, padding-inline 8px, transition 0.2s
- Mobile (<768px): collapse outer grid to single column; inner price list also single column

Add .reveal to .pricing-card.
Do not modify other sections. Return index.html + style.css.
```

---

## STEP 7 — #addons

```
Step 7 of 12: Build the #addons section ("Дополнительный уход").

In index.html replace the empty <section id="addons"> with content from docs/project.md:
- .container with one wide .addons-card (white, padding 32px, radius 16px, border 1px solid var(--border))
- Inside: .section-label "Дополнительный уход" + <h2> + sub
- Below: grid of 6 .icon-tile, equal width, gap 16px
- Each .icon-tile:
  - emoji 28px on top
  - label below (Inter 500 13px, var(--text))
  - hover: translateY(-2px), transition 0.2s

Tiles (from docs/project.md):
🦷 Чистка зубов · ✂️ Стрижка когтей · 🛁 Гипоаллергенное мытьё · 👂 Чистка ушей · 🐾 Гигиена подушечек лап · ✨ Парфюм для шерсти

In css/style.css:
- .addons-grid: display grid, grid-template-columns repeat(6, 1fr), gap 16px
- Mobile (<768px): grid-template-columns repeat(3, 1fr) with 2 rows
- 480px: repeat(2, 1fr) with 3 rows

Add .reveal to .addons-card and stagger reveal on .icon-tile children.
Do not modify other sections. Return index.html + style.css.
```

---

## STEP 8 — #masters

```
Step 8 of 12: Build the #masters section (masters + subscription).

In index.html replace the empty <section id="masters"> with content from docs/project.md:
- .container with two-column grid 1.5fr 1fr (desktop), single col mobile, gap 24px

Block A (.masters-card):
- White surface, radius 16px, padding 32px
- .section-label "Наши мастера" + <h3> + sub
- Row of 2 master items (each a flex column, text-align center):
  - <img class="master-avatar"> (200×200 round, object-fit cover)
  - name (Syne 16px)
  - role (Inter 13px var(--muted))
- Masters: Анна Соколова — Грумер · 8 лет опыта; Мария Левина — Грумер-стилист · 6 лет опыта
- Image paths: assets/masters/master-1.webp, master-2.webp (use placeholder circles if missing)

Block B (.subscription-card — accent):
- background var(--accent), color #FFFFFF, radius 20px, padding 32px
- <h3> "Абонемент заботы"
- Body text from docs/project.md
- Big circular sticker bottom-right "−15%" (white circle, ~96px, position absolute, color var(--accent), Syne 700 22px)
- .btn-ghost "Узнать подробнее →" but inverted: white border, white text, transparent bg, hover bg rgba(255,255,255,0.12)
- position relative on parent so sticker can absolute-position

In css/style.css add the styles above. Mobile: stack columns, sticker scales down to 80px.

Add .reveal to both blocks.
Do not modify other sections. Return index.html + style.css.
```

---

## STEP 9 — #reviews

```
Step 9 of 12: Build the #reviews section ("Отзывы клиентов") with carousel.

In index.html replace the empty <section id="reviews"> with content from docs/project.md:
- .container with header row: <h2> + sub on the left, prev/next arrow buttons on the right
- .reviews-track wrapper (overflow hidden)
- Inside: flex track of 3 .review-card elements (gap 20px)
  - Desktop: 3 visible at once (no carousel needed at this size)
  - Mobile: 1 visible, swipeable, arrows control translation

Each .review-card (white surface, radius 16px, padding 24px):
- Top row: <img class="avatar" 48×48 round> + <strong> name (Syne 15px) + small pet line (Inter 12px var(--muted))
- 5 stars row (use ⭐ emoji or inline SVG, color var(--accent))
- Body text (Inter 14px, line-height 1.6)

Reviews (from docs/project.md):
- Ольга / Пудель Тоша / [text]
- Ирина / Мальтезе Микка / [text]
- Дмитрий / Кокер-спаниель Барон / [text]

Avatar paths: assets/reviews/client-1.webp ... client-3.webp (use solid-color placeholder circles if missing).

In css/style.css:
- .reviews-track: display flex, gap 20px, transition transform 0.4s ease
- .review-card: flex 0 0 calc((100% - 40px) / 3) on desktop, flex 0 0 100% on mobile
- Arrow buttons: 40×40 circle, var(--surface), border 1px var(--border), hover var(--surface-soft)
- Disabled state: opacity 0.4, pointer-events none

In js/main.js add:
- Carousel logic: track current index, prev/next click translates the .reviews-track by card width + gap
- Disable prev at index 0, disable next at last index
- Touch swipe support (touchstart/touchmove/touchend, threshold 50px)
- Recalculate on window resize
- Disable swipe handlers at desktop breakpoint (just show all 3)

Add .reveal to .reviews wrapper.
Do not modify other sections. Return all 3 files.
```

---

## STEP 10 — #showcase (the heaviest one)

```
Step 10 of 12: Build the #showcase section — Before/After + booking.

In index.html replace the empty <section id="showcase"> with two-column grid (1fr 1fr desktop, stacked mobile, gap 24px). Content from docs/project.md.

=== Block A: .ba-card (Before/After) ===
- White surface, radius 16px, padding 24px
- <h3> "До и после 🐶"
- .ba-frame (position relative, aspect-ratio 1/1, overflow hidden, radius 12px):
  - <img class="ba-after" src="assets/before-after/after.webp" alt="После груминга"> (full size, base layer)
  - <img class="ba-before" src="assets/before-after/before.webp" alt="До груминга"> (full size, absolute inset 0, will be clipped)
  - .ba-handle (vertical line + circular grip with ⇆ icon, position absolute, left 50%, full height, draggable)
- Caption row below: "До" (left) + small caption "Потяните разделитель" (center, var(--muted)) + "После" (right)

=== Block B: .booking-card (Online booking) ===
- White surface, radius 16px, padding 24px
- <h3> "Запись онлайн 🐾" + sub
- Two-column grid inside (1fr 1fr): mini-calendar left, form right (stack on <900px)

Mini-calendar:
- Header row: prev arrow ‹ + month label "Май 2026" + next arrow ›
- Weekday row: Пн Вт Ср Чт Пт Сб Вс
- Day grid: 7 columns × 5–6 rows, each cell 36×36 round
- Today: outline 1px var(--border)
- Selected: bg var(--accent), white text
- Past days: var(--muted), pointer-events none
- Other-month days: hidden (empty cells)

Form fields (each label + input stacked):
- input[type=text] "Ваше имя"
- input[type=tel] "Телефон" (placeholder "+7 (___) ___-__-__")
- select "Услуга" — Стрижка / Купание / Педикюр / Тримминг / Комплекс
- .time-slots row of 4 pills: 10:00, 12:30, 15:00, 17:30 (single-select)
- .btn-primary full-width "Записаться" (disabled until day + slot + name + phone all set)
- Microcopy below: "🔒 Подтверждение придёт в Telegram в течение часа"

In css/style.css add all the above styles. Inputs: bg var(--surface-soft), no border, radius 10px, padding 12px 16px, focus outline 2px solid var(--accent). Time slot pills: ghost style; .is-active = filled var(--accent) white text.

In js/main.js add:

1) Before/After splitter:
- Track pointer position over .ba-frame (mousedown/mousemove/mouseup + touchstart/touchmove/touchend)
- Compute % from left edge, clamp 0–100
- Set .ba-before clip-path: inset(0 calc(100% - X%) 0 0)
- Set .ba-handle left: X%
- Default position 50%
- Add cursor: ew-resize

2) Mini-calendar:
- State: currentMonth (default May 2026), selectedDay
- Render grid based on currentMonth (compute first day of month, days in month)
- Today's date hardcoded as 2026-05-14 (project context)
- Click day cell (if not past) → set selectedDay, re-render with .is-selected
- Prev/next arrows → change currentMonth, re-render
- Past months: prev arrow disabled if currentMonth <= today's month

3) Time slot select:
- Click pill → toggle .is-active (single-select within group)

4) Form submit:
- On submit (preventDefault), validate name/phone/day/slot/service all set
- Build message: "Здравствуйте! Хочу записаться: %услуга%, %день месяц%, %время%. Имя: %имя%, тел: %телефон%."
- Open https://t.me/chistiypes?text=encodeURIComponent(message) in new tab
- Show inline success message "Открываем Telegram…" for 2s, then reset form

Use prefersReducedMotion to skip the splitter's smooth-snap animation but keep drag working.

Add .reveal to both blocks.
Do not modify other sections. Return all 3 files.
```

---

## STEP 11 — Polish reveal animations

```
Step 11 of 12: Polish scroll-reveal animations across all sections.

In js/main.js extend the scroll-reveal helper:
- Replace IntersectionObserver-only logic with GSAP ScrollTrigger where available (window.gsap and window.ScrollTrigger)
- For each [data-reveal] element:
  - Default animation: opacity 0 → 1, y 24px → 0, duration 0.6s, ease power2.out
  - When data-reveal-stagger is set on a parent, animate its direct children with stagger 0.1s
  - ScrollTrigger start: "top 85%", once true
- Fall back to the existing IntersectionObserver path if GSAP fails to load
- Skip entirely when prefersReducedMotion

In index.html replace existing .reveal classes with data-reveal on:
- #hero h1, badge, sub, CTAs (data-reveal-stagger on parent)
- #breeds heading + .breeds-grid (stagger on cards)
- #pricing card
- #showcase .ba-card and .booking-card (separately, no stagger)
- #masters .masters-card and .subscription-card
- #addons heading + .addons-grid (stagger on tiles)
- #reviews heading + .reviews-track (stagger on cards)

In css/style.css remove the old .reveal/.is-visible block and replace with:
[data-reveal] { opacity: 0; transform: translateY(24px); }
@media (prefers-reduced-motion: reduce) { [data-reveal] { opacity: 1; transform: none; } }

Do not modify section content. Return all 3 files.
```

---

## STEP 12 — QA & polish pass

```
Step 12 of 12: QA + polish pass.

Read PROMPT_REVIEW.md and audit current index.html + css/style.css + js/main.js.
Score each category 1–10. Show file:line for every problem found.

Then fix the TOP-5 issues by conversion impact in this same response. Specifically check and fix:

1) No horizontal scroll at 375px on any section
2) All tap-zones >= 44×44px on mobile
3) CTA visible above the fold at 375px in #hero
4) prefers-reduced-motion fully respected (no GSAP, no parallax, no carousel auto-snap)
5) All Telegram links point to https://t.me/chistiypes
6) All images have width/height attributes (no CLS)
7) No hardcoded colors outside :root
8) <html lang="ru">, full meta tags, og:image set
9) Burger menu closes on link click + Esc
10) Mini-calendar disables past days correctly
11) Booking form disabled until valid

Return all 3 files complete with the fixes applied. End with a one-paragraph summary of what was changed and a checklist of remaining TODOs (e.g. missing real images).
```

---

## After all 12 steps

- Replace placeholder images in `assets/` with real photos (hero poodle, 5 breeds, before/after pair, 2 masters, 3 reviewer avatars, footer decor).
- Test on real devices (iOS Safari + Chrome Android).
- Run Lighthouse, target 90+ mobile.
- Take a full-page screenshot for the devbymax portfolio.
- Deploy via `PROMPT_DEPLOY.md`.
