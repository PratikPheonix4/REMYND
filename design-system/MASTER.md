# REMYND — Design System

Single source of truth for the REMYND portfolio design tokens, component
specs, and usage guidance. Generated with the `ui-ux-pro-max:design-system`
skill conventions (primitive → semantic → component token layers).

Brand: **REMYND** — automatic WhatsApp membership renewal reminders for gyms.
Stack: Vite + React 19 + TypeScript + Tailwind CSS v3 + shadcn/ui + framer-motion.

---

## Token architecture

Three layers, per the design-system skill:

```
Primitive (raw values)
       ↓
Semantic (purpose aliases)
       ↓
Component (component-specific overrides)
```

### Primitive tokens (`src/index.css`, `tailwind.config.ts`)

| Token | Value | Role |
|-------|-------|------|
| `--color-offwhite` | `#fbfaf7` | Page background |
| `--color-nearblack` | `#141414` | Primary text, headings, default button bg |
| `--color-softgrey` | `#8b8a87` | Secondary/muted text, nav links |
| `--color-green` | `#1b7a46` | Primary action (green) button bg |
| `--color-green-hover` | `#156237` | Green button hover |
| `--font-sans` | `Inter, sans-serif` | Body, UI labels |
| `--font-serif` | `Newsreader, serif` | Headings (h1–h4) |

### Semantic tokens

| Token | Maps to | Used for |
|-------|---------|----------|
| `--color-bg` | `--color-offwhite` | Page/surface background |
| `--color-fg` | `--color-nearblack` | Primary text |
| `--color-fg-muted` | `--color-softgrey` | Secondary text |
| `--color-accent` | `--color-green` | Primary CTAs |
| `--color-accent-hover` | `--color-green-hover` | CTA hover |

### Component tokens

| Token | Default | Hover | Active | Disabled |
|-------|---------|-------|--------|----------|
| `--btn-bg` | nearblack | nearblack | nearblack | muted |
| `--btn-text` | offwhite | offwhite | offwhite | offwhite/50 |
| `--btn-border` | none | none | none | none |
| `--btn-shadow` | none | ring-2 nearblack | none | none |

---

## Tailwind theme (`tailwind.config.ts`)

Extended theme values:

- `colors`: `offwhite`, `nearblack`, `softgrey`
- `fontFamily.sans`: `['Inter', 'sans-serif']`
- `fontFamily.serif`: `['Newsreader', 'serif']`
- `borderRadius.pill`: `9999px`

CSS variables in `src/index.css` mirror the Tailwind colors so components can
reference `var(--offwhite)` etc. directly when needed.

---

## Spacing scale

| Step | Tailwind | Value | Use |
|------|----------|-------|-----|
| 1 | `px-2` / `py-1` | 0.5rem | Tight insets |
| 2 | `gap-4` / `mb-6` | 1rem–1.5rem | Section rhythm |
| 3 | `px-6` / `py-4` | 1.5rem | Card padding |
| 4 | `px-12` / `pb-12` | 3rem | Hero page edges |

---

## Typography scale

| Element | Size | Weight | Family | Color |
|---------|------|--------|--------|-------|
| h1 (hero headline) | 4xl–6xl | semibold | serif | nearblack |
| h2 (section titles) | 3xl–4xl | semibold | serif | nearblack |
| body / subtitle | lg–xl | normal | sans | softgrey |
| small / caption | xs–sm | normal | sans | softgrey |
| button label | sm | medium | sans | offwhite / nearblack |
| uppercase label (trust corner) | xs | semibold | sans | softgrey |

Headings use `leading-tight tracking-tight`; body uses `leading-relaxed`.

---

## Component specs

### Button (`src/components/ui/button.tsx`)

Built with `cva`, `clsx`, `tailwind-merge` via `cn()` helper.

| Prop | Values | Default |
|------|--------|---------|
| `variant` | `default` \| `outline` \| `green` \| `ghost` | `default` |
| `size` | `sm` \| `default` \| `lg` | `default` |
| `asChild` | boolean | `false` |
| `href` | string | — |

- All sizes are `rounded-pill` (9999px).
- Focus-visible ring: `focus-visible:ring-2 focus-visible:ring-nearblack focus-visible:ring-offset-2`.
- Disabled: `pointer-events-none`, `opacity-50`.
- `lg` size = `h-12 px-8` → comfortably above 44px tap target.
- `default` = `h-11 px-6` → 44px height, meets 44px tap target.

Usage: primary CTAs use `variant="green" size="lg"`; secondary use `variant="outline"`.

### Ring cards (hero)

Six cards: Scan, Saved, Remind, Renew, Track, Paid. Each shows `label` + `caption`
from `site.ringCards`. Layout: grid on desktop, stacked row on mobile (<768px).
The hero image (`public/images/hero-man.webp`) loads locally behind/beside the cards.
Ring rotation animation uses framer-motion `transform` + `opacity` only, easing
`cubicBezier(0.2, 0.8, 0.2, 1)`, paused via `IntersectionObserver` when out of view
and disabled under `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`).

---

## Section usage guidance

All copy lives in `src/config/site.ts` — edit there, not in components.

| Section | Source | Notes |
|---------|--------|-------|
| Hero | `site.hero`, `site.ringCards`, `site.trustCorner`, `site.calmCorner` | Headline split into two lines; subtitle uses `\n` for line breaks |
| Nav | `site.nav`, `site.navButtonLabel`, `site.navButtonHref` | Sticky, anchors scroll to section ids |
| How it works | `site.howItWorks` | 4 steps, label + body each |
| Owner app | `site.ownerApp` | 3 tabs, fictional members, mark-paid toggle |
| Pricing | `site.pricing` | 2 packs, Meta charge note |
| Reviews | `site.reviews` | All sample (`isSample: true`), replace before launch |
| FAQ | `site.faqs` | Keyboard-usable accordion |
| Contact | `site.contact` | WhatsApp button + email |

### Pre-launch replacements

1. WhatsApp number: `91XXXXXXXXXX` → real number in `WHATSAPP_LINK`.
2. Reviews: replace `src/data/reviews.ts` with real reviews, remove `isSample: true`.
3. Contact: replace `[Your name]` / `[Your name]@example.com`.
4. Hero image: `public/images/hero-man.webp` (already downloaded).
5. Owner app members: replace fictional sample data.

---

## Accessibility

- Skip-to-content link, keyboard-usable FAQ accordion (`aria-expanded` in sync).
- 44px minimum tap targets on all buttons (`lg` size = 48px, `default` = 44px).
- Contrast: nearblack (#141414) on offwhite (#fbfaf7) ≈ 15:1; softgrey (#8b8a87) on offwhite ≈ 3.1:1 for large text only — avoid softgrey for small body text.
- `sr-only` focus styles for the skip link.
- `MotionConfig reducedMotion="user"` removes motion under `prefers-reduced-motion`.

---

## Animation (framer-motion)

- `LazyMotion` with `domAnimation` features.
- `MotionConfig reducedMotion="user"`.
- Reveal: `initial={{ opacity: 0, y: 30 }}` → `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, amount: 0.25 }}`.
- Easing: `cubicBezier(0.2, 0.8, 0.2, 1)`.
- Only `transform` + `opacity` animated (no layout-thrashing properties).
- Hero ring: `whileInView` rotate, paused via `IntersectionObserver` when out of view.

---

## Files to touch when changing the design system

- `tailwind.config.ts` — theme colors, fonts, borderRadius
- `src/index.css` — CSS variable layer, base element styles
- `src/components/ui/button.tsx` — Button component + variants
- `src/lib/utils.ts` — `cn()` helper
- `src/config/site.ts` — all visible copy
- `design-system/MASTER.md` — this document (keep in sync)
