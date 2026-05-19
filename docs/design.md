# Design System — ЧистыйПёс (portfolio showcase)

> This site is a portfolio piece for devbymax, not a real business.
> Design language: warm, natural, beige + olive — visually distinct from generic AI-aesthetic landing pages.

## Colors
```css
--bg:           #F2EDE3   /* warm beige page background */
--bg-alt:       #E8E2D4   /* footer + decorative zones */
--surface:      #FFFFFF   /* cards, forms */
--surface-soft: #FAF7F0   /* hover state, secondary blocks */
--accent:       #8FA76F   /* muted olive — buttons, prices, highlights */
--accent-dark:  #6E8654   /* hover state for primary buttons */
--text:         #1F1F1A   /* headings, body */
--muted:        #8B8278   /* secondary text, labels */
--border:       rgba(31,31,26,0.08)   /* card borders */
--badge-bg:     #EFE9DA   /* pill/tag background */
```

## Fonts
Headings: Syne (Google Fonts CDN, weights 600 + 700)
Body: Inter (Google Fonts CDN, weights 400 + 500 + 600)

## Typography scale
| Use | Font | Weight | Size | Line-height |
|---|---|---|---|---|
| Hero H1 | Syne | 700 | 56–72px | 1.05 |
| Section H2 | Syne | 600 | 36–44px | 1.15 |
| Card H3 | Syne | 600 | 20–24px | 1.25 |
| Body | Inter | 400 | 16px | 1.65 |
| Small / caption | Inter | 500 | 13–14px | 1.5 |
| Label / pill | Inter | 500 | 11–12px, uppercase, letter-spacing 0.1em | — |
| Price | Syne | 700 | 18–22px, color `--accent` | — |

Hero accent word ("любимца") — same Syne 700, color `--accent`.

## Spacing
Section vertical padding: 80–100px desktop / 56px mobile
Container max-width: 1200px, side padding 24px
Card padding: 24–32px
Gap between cards: 16–24px

## Components

### Cards (base)
```
background: var(--surface)
border: 1px solid var(--border)
border-radius: 16px
box-shadow: 0 2px 20px rgba(31,31,26,0.04)
```
Hover (interactive cards only):
```
translateY(-4px)
box-shadow: 0 8px 32px rgba(31,31,26,0.06)
transition: 0.3s ease
```

### Card (accent — subscription block)
```
background: var(--accent)
color: #FFFFFF
border-radius: 20px
padding: 32px
```

### Button primary
```
background: var(--accent)
color: #FFFFFF
border-radius: 10px
padding: 14px 28px
font: Inter 600 15px
transition: 0.2s ease
hover: background var(--accent-dark), transform scale(1.02)
```

### Button ghost
```
background: transparent
border: 1px solid var(--border)
color: var(--text)
hover: background var(--surface-soft)
```

### Badge / pill
```
background: var(--badge-bg)
color: var(--text)
border-radius: 100px
padding: 6px 14px
font: Inter 500 12px
```

### Price row (used in #pricing)
- Flexbox row, justify-content: space-between
- Name: Inter 400 15px, color var(--text)
- Dotted leader between name and price (border-bottom: 1px dotted var(--border) on a flex-grow spacer)
- Price: Syne 700 16px, color var(--accent)
- Row hover: background var(--surface-soft)

### Breed card (used in #breeds)
- White surface, radius 16px, padding 16px
- Round photo on top (120×120, object-fit: cover, border-radius: 50%)
- Breed name centered (Syne 600 16px)
- Price centered (Inter 500 13px, color var(--accent))

### Booking form (used in #showcase)
- Inputs: surface-soft background, no border, radius 10px, padding 12px 16px, focus ring `--accent` 2px
- Time slot pills: radius 8px, padding 8px 14px, ghost style; active = filled `--accent` with white text
- Submit button: full-width primary

### Mini-calendar (used in #showcase)
- Container: surface, radius 16px, padding 20px
- Month label: Syne 600 16px, prev/next arrows on either side
- Weekday row: Inter 500 11px uppercase, color var(--muted)
- Day cells: 36×36px, radius 50%, hover surface-soft
- Today: outline 1px solid var(--border)
- Selected: fill var(--accent), white text
- Past days: color var(--muted), pointer-events: none

### Review card (used in #reviews)
- White surface, radius 16px, padding 24px
- Top row: avatar 48px round + name (Syne 15px) + pet (Inter 12px muted)
- Body: Inter 400 14px, line-height 1.6
- Bottom: 5 stars in --accent

### Icon tile (used in #addons)
- Transparent background, centered emoji 28px + label below
- Hover: translateY(-2px)

### Section label / kicker
- Inter 500 11px, uppercase, letter-spacing 0.1em, color var(--muted)
- Sits above H2 with 8px gap

## Animations
- Scroll reveal: GSAP ScrollTrigger or IntersectionObserver, fade + translateY(24px), duration 0.6s, stagger 0.1s
- Hero parallax: dog photo translateY(0 → -40px) scroll-linked
- Before/After splitter: live drag, no easing
- Reviews carousel: translateX with transition 0.4s ease
- All gated on `prefers-reduced-motion: no-preference`

## Responsive breakpoints
- Mobile: 375px (default)
- Tablet: 768px
- Desktop: 1200px

Mobile-specific:
- Hero: single column, photo below text, CTAs full-width stacked
- #breeds: horizontal scroll-snap carousel (instead of 5-column grid)
- #pricing: single-column price list
- #showcase: stacked (Before/After above, booking below)
- #masters: stacked
- #addons: 3×2 grid
- #reviews: 1 card visible, swipe
- Footer: columns stacked, decorative image hidden
