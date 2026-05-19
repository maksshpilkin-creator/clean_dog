# Prompts — ЧистыйПёс finish-line

The base structure is built (all 9 sections, JS for splitter/calendar/carousel/burger all live).
These prompts close the gap to portfolio-ready: real assets, polish, visual delight, SEO, final QA.
Run in order. Each prompt is self-contained and copy-paste ready.

---

## STEP 1 — Real images (placeholders → final assets)

```
Step 1 of 9: Replace all image placeholders with real assets and clean up TODO comments.

Audit current state — every <img> with a missing src or every CSS placeholder needs to be replaced. Currently affected:
- #hero: .hero__photo--placeholder gradient — needs real <img>
- #breeds: 5x .breed-photo--placeholder gradients — need real <img>
- #showcase: ba-before/ba-after exist but assets/before-after/*.webp may be missing
- #masters: 2x master avatars (assets/masters/master-1.webp, master-2.webp)
- #reviews: 3x client avatars (assets/reviews/client-1..3.webp)
- #footer: .site-footer__decor empty box — needs decorative image

For each missing asset, use https://images.unsplash.com/ direct URLs with format params (auto=format&fit=crop&w=...&q=80), picking warm-toned, soft-lit shots:
- Hero: small fluffy poodle/groomed dog, vertical, ~600x750
- Breeds: portrait of each breed (yorkie, spitz, maltese, cocker, poodle), 240x240 square
- Before-after: pair of dog photos (one slightly desaturated for "before")
- Masters: two warm professional headshots of women, 200x200 square
- Reviews: three friendly headshots, 96x96 square
- Footer decor: warm interior shot (eucalyptus vase, grooming flat-lay, sleeping puppy), ~280x280

Update index.html:
- Replace .hero__photo--placeholder with <img class="hero__photo" src="..." alt="Пудель после груминга" width="600" height="750" loading="eager" decoding="async" fetchpriority="high">
- Replace each .breed-photo--placeholder with <img class="breed-photo" src="..." alt="[breed name]" loading="lazy" decoding="async" width="120" height="120">
- Replace .site-footer__decor empty div with <img class="site-footer__decor-img" src="..." alt="" aria-hidden="true" width="280" height="280" loading="lazy">
- Verify all other <img> have correct src

Update style.css:
- Remove .hero__photo--placeholder and .breed-photo--placeholder rules
- Add .site-footer__decor-img: width 100%, max-width 200px, border-radius 16px, object-fit cover

Remove all asset-related TODO HTML comments.
Return all 3 files complete (only modified ones if main.js doesn't change).
```

---

## STEP 2 — Sticky-header anchor scroll offset

```
Step 2 of 9: Fix anchor scroll positions so clicking nav links doesn't hide section tops behind the sticky header.

In css/style.css add to :root:
  --header-h: 72px;

Apply to every section (and #hero):
  scroll-margin-top: var(--header-h);

Mobile (<768px) header is shorter — set --header-h: 64px on body in a media query.

In js/main.js: after DOM ready, measure actual header height once and set the CSS variable:
  document.documentElement.style.setProperty('--header-h', headerEl.offsetHeight + 'px');
Update on resize (debounced, 200ms).

When a burger menu link is clicked on mobile, set body.style.overflow = '' BEFORE the scroll happens so the menu close doesn't compete with the scroll.

Return css/style.css + js/main.js.
```

---

## STEP 3 — Phone input mask + form polish

```
Step 3 of 9: Polish the booking form UX.

In js/main.js add a phone input mask for #bf-phone:
- Format as +7 (XXX) XXX-XX-XX as user types
- Strip non-digits, prepend 7 if user types 8 first
- Allow paste of any format
- On focus, if empty, prefill "+7 ("

Inline error states:
- Show a small inline error under each booking field if it loses focus while empty (after first interaction)
- Use .booking-field--error modifier and <small class="booking-field__error"> below the input
- Submit button text changes to "Открываем Telegram…" while the 2s status is showing; also set aria-busy="true"

In css/style.css add:
- .booking-field--error .booking-input { outline: 2px solid #c25b4a; }
- .booking-field__error { display: none; color: #c25b4a; font-size: 12px; margin-top: 4px; }
- .booking-field--error .booking-field__error { display: block; }
- Reserve a small bottom slot so the error doesn't shift layout (min-height on .booking-field, or padding-bottom)

Return css/style.css + js/main.js + the booking form portion of index.html if you add error <small> elements.
```

---

## STEP 4 — Active nav link on scroll

```
Step 4 of 9: Highlight the current section in the header nav while scrolling.

In js/main.js add a scroll-spy:
- Target sections: #breeds, #pricing, #showcase, #masters, #reviews
- IntersectionObserver with rootMargin "-40% 0px -55% 0px" (active section ≈ middle of viewport)
- When a section is intersecting, add .is-active to the matching nav link in #site-nav and remove from siblings
- Apply same logic to .mobile-menu__list links

In css/style.css:
- .site-header__nav a.is-active { color: var(--accent-dark); position: relative; }
- .site-header__nav a.is-active::after { content: ""; position: absolute; bottom: 8px; left: 4px; right: 4px; height: 2px; background: var(--accent); border-radius: 2px; }
- .mobile-menu__list a.is-active { color: var(--accent-dark); }

Return css/style.css + js/main.js.
```

---

## STEP 5 — Avatar initials fallback

```
Step 5 of 9: When master/review avatar images fail to load, show initials on a colored circle instead of an empty space.

In js/main.js, replace initImageErrorFallback so that on image error:
- Extract initials from the closest .master-item__name or .review-card__name (first 2 letters of first word, uppercased — "Анна Соколова" → "АС"; "Ольга" → "О")
- Replace the <img> with <span class="avatar-fallback" data-initials="АС">АС</span> inside the same wrap
- Pick a deterministic background tint by index from a small palette

In css/style.css:
- .avatar-fallback { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: "Syne"; font-weight: 700; font-size: clamp(14px, 4vw, 28px); color: var(--text); background: var(--badge-bg); }
- Modifier classes .avatar-fallback--a/b/c with slightly different bg tints (var(--badge-bg), var(--surface-soft), rgba(143,167,111,0.18))

Aspect-ratio is enforced by the parent wrap (200×200 or 48×48) so the same .avatar-fallback works for both.

Return css/style.css + js/main.js.
```

---

## STEP 6 — Visual delight: decoration + section rhythm

```
Step 6 of 9: Add subtle decoration to break the "white card after white card" rhythm.

In css/style.css:

1) Alternating section background — apply var(--surface-soft) as background to #pricing, #masters, #reviews. Inner cards stay white so they still float against the soft beige.

2) Soft radial accent in #hero:
- .hero { position: relative; isolation: isolate; }
- .hero::before — pseudo-element with radial gradient from var(--accent) at top-right, opacity 0.08, no pointer-events, z-index -1

3) Decorative paw prints (CSS-only):
- .deco-paw — small inline-SVG background, 24px, color rgba(143,167,111,0.18)
- Sprinkle 2–3 across #breeds and 1 in the corner of .subscription-card
- aria-hidden, position absolute, hidden on mobile <768px

4) Subtle hairline divider between #addons and #reviews — 1px var(--border), max-width 80px, centered, decorative

5) Optional very-light paper texture on body:
- background-image: data-URI feTurbulence noise at opacity 0.025, fixed
- Skip via @media (prefers-reduced-data: reduce)

Do NOT change typography. Do NOT change card backgrounds.

Return css/style.css + index.html (only if .deco-paw <span> elements need to be added inline).
```

---

## STEP 7 — Animated count-up + hero badge polish

```
Step 7 of 9: Add an animated count-up to the hero floating badge "более 500 счастливых клиентов".

In index.html, restructure the floating badge:
  <p class="hero__floating-badge" aria-label="Рейтинг и клиенты">
    <span class="hero__floating-badge__rating">⭐ 4.9</span>
    <span class="hero__floating-badge__sep">·</span>
    <span>более <span class="count-up" data-target="500" data-duration="1400">0</span> счастливых клиентов</span>
  </p>

In js/main.js add a count-up helper:
- For each .count-up: IntersectionObserver (threshold 0.5)
- When in view: animate textContent from 0 to data-target over data-duration ms via requestAnimationFrame, ease-out
- Format with Intl.NumberFormat('ru-RU') if value > 999
- If prefersReducedMotion: jump straight to target

Subtle pulse on the rating star:
- @keyframes star-pulse: scale 1 → 1.05 → 1
- .hero__floating-badge__rating { display: inline-block; transform-origin: center; animation: star-pulse 2.5s ease-in-out infinite; }
- @media (prefers-reduced-motion: reduce) { .hero__floating-badge__rating { animation: none; } }

Return all 3 files.
```

---

## STEP 8 — SEO + structured data

```
Step 8 of 9: Production-grade SEO and metadata.

In index.html <head>:

1) Canonical:
  <link rel="canonical" href="https://chistiypes.netlify.app/" />

2) JSON-LD LocalBusiness (placeholder data, fake but realistic):
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "PetStore",
    "name": "ЧистыйПёс",
    "description": "Профессиональный груминг собак и кошек в Москве. Онлайн-запись через Telegram.",
    "url": "https://chistiypes.netlify.app/",
    "telephone": "+7 495 000 00 00",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "ул. Ленина, 1",
      "addressLocality": "Москва",
      "addressCountry": "RU"
    },
    "openingHours": "Mo-Su 10:00-21:00",
    "priceRange": "₽₽",
    "image": "https://chistiypes.netlify.app/assets/og.jpg",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "500"
    }
  }
  </script>

3) Add if missing:
  <meta name="theme-color" content="#F2EDE3">
  <meta name="format-detection" content="telephone=no">
  <link rel="apple-touch-icon" href="/assets/favicon.svg">

4) Verify assets/og.jpg exists at 1200×630. If not, add a TODO comment in <head> describing the design (warm beige bg, dog photo right, "ЧистыйПёс — Груминг в Москве" left, accent-color CTA pill).

Create two new root files:

robots.txt:
  User-agent: *
  Allow: /
  Sitemap: https://chistiypes.netlify.app/sitemap.xml

sitemap.xml: single-URL sitemap pointing to /, with <changefreq>monthly</changefreq>, <priority>1.0</priority>, and today's <lastmod> in YYYY-MM-DD.

Return index.html + robots.txt + sitemap.xml.
```

---

## STEP 9 — Final QA + Lighthouse pass

```
Step 9 of 9: Final audit and polish.

Read PROMPT_REVIEW.md and audit the site. Check and fix:

1) Accessibility
- Visible :focus-visible state globally (outline 2px solid var(--accent), offset 2px)
- Burger button aria-controls + aria-expanded reflect state
- Calendar day buttons have aria-label like "5 мая, выбрать день"
- .ba-handle keyboard accessible: arrow-left/right shifts splitter by 5%, Home/End → 0/100
- Slot pills use aria-pressed in addition to .is-active
- All decorative images aria-hidden="true"

2) Responsive
- No horizontal scroll at 320, 375, 414, 768, 1024, 1200, 1440
- Hero CTA visible above fold at 375×667 (iPhone SE)
- Booking form usable at 320px width
- Footer columns stack cleanly on narrow tablet (no orphan column)

3) Performance
- Hero image: fetchpriority="high", loading="eager"
- Other images: loading="lazy", explicit width/height
- Unsplash URLs include &w= and &q=80
- Google Fonts <link> uses display=swap
- GSAP loaded with defer
- No console.log in main.js

4) Visual polish
- Card radii are only 16 or 20 (no random values)
- Subscription sticker doesn't overlap text on narrow screens
- Reviews carousel arrows visible on mobile (not hidden by sticky header)
- Calendar days fit at 320px wide
- .mobile-menu__inner has overflow-y: auto so tall menus scroll

5) Conversion
- Every CTA points to https://t.me/chistiypes
- Telegram message from booking form is well-formed (no double spaces, correct order)
- Form cannot submit until valid
- Success state clearly tells the user what happened

Apply fixes inline. End with a short audit report:
- Score per category (1–10)
- Top 5 issues fixed
- Remaining TODOs (if any)

Return all modified files.
```

---

## After all 9 steps

- Run Lighthouse mobile + desktop, target 90+ across the board
- Test on real devices (iOS Safari, Chrome Android)
- Take a full-page screenshot for the devbymax portfolio
- Deploy via PROMPT_DEPLOY.md
- Add the live URL + screenshot to the portfolio entry
