# GymRenewal portfolio

Portfolio site for automatic WhatsApp membership-renewal reminders for gyms.
Members scan a QR card, fill a Google Form, details land in the gym's Google
Sheet, and a daily n8n workflow sends WhatsApp reminders before plan expiry.

Stack: Vite + React 19 + TypeScript. The hero is the ThreeUI "living-green"
landing page served in a sandboxed iframe (see the Hero section below).

## Structure

```
src/
  main.tsx             # entry point
  App.tsx              # sections in order: Hero, How it works, Owner app,
                       # Pricing, Reviews, FAQ, Contact
  components/          # one component per section
  config/site.ts       # single source of truth: all copy, prices, contact
  data/reviews.ts      # placeholder reviews (isSample: true on every entry)
  shaders/             # verified ThreeUI source (LandingPageFrame, pageTypography,
                       # pageRecipes, threeui.css)
  index.css            # Lexend-based design system, mobile first,
                       # prefers-reduced-motion
public/
  landing-pages/
    gym-hero.html          # authored hero copy (modified inner-green-3d.html)
    inner-green-3d.html    # canonical reference (untouched)
    inner-green-assets/    # three.min.js, card images, Lexend font
```

## Scripts

- `npm run dev` — dev server (localhost:5173)
- `npx vite build` — production bundle (works; see note below)
- `npm run preview` — serve the production bundle locally

Note: `npm run build` runs `tsc -b && vite build`. `tsc -b` reports one
pre-existing `TS6133` ("DM_MONO is declared but its value is never read") in
`src/shaders/landing-pages/pageRecipes.ts`. That file is a verbatim copy of
the ThreeUI bundle source (SHA-256 verified) and is intentionally left
untouched; `vite build` itself succeeds and emits `dist/`.

## Hero

`src/components/Hero.tsx` renders `public/landing-pages/gym-hero.html` inside
`LandingPageFrame` (the same sandboxed-frame contract as ThreeUI), with the
`SYLVA_TYPOGRAPHY` recipe (Lexend, `primaryColor #ffffff`, heading/body weight
300). The authored HTML file is never rewritten; typography is appended to the
frame's head on load, so the file stays byte-exact.

Visible hero copy lives in `gym-hero.html`:
- Headline: "Never lose a renewing member"
- Subline: "Automatic WhatsApp renewal reminders for gyms."
- Four text-only cards: Scan, Saved, Reminded, Tracked (replacing the two
  authored photo cards).

The iframe loads `three.min.js` from `/landing-pages/inner-green-assets/`
(608,081 bytes, SHA-256 `8a5f7249903b54d30f79f708699d2fed2d6a1d0741a4cd41377d1f01bb5a2271`,
verified byte-for-byte against the ThreeUI bundle).

### Hero source drift (read before changing)

The canonical page `public/landing-pages/inner-green-3d.html` is kept as the
untouched reference. The registered ThreeUI bundle lists it as `sourceUrl`-only
(no embedded code) with a registered SHA-256 of `69c3694b…`; the live page
fetched from threeui.com hashes `c5de3e42e1a088aeb2fe6a0430dedc03664ed02c59ec0fb9432b5724fb51ed61`
(198,295 bytes) and does not match the registered hash. Per the user's
instruction, the live page was used as the reference and copied to
`gym-hero.html`, whose visible text and two cards were then edited
(headline, subline, two photo cards → four text cards). Three.js, shaders,
motion, interactions and asset paths are untouched. A diff versus
`inner-green-3d.html` confirms only the four edited blocks changed.

## Content

All copy, prices and contact details live in `src/config/site.ts` — edit
there to change anything on the site. WhatsApp placeholder:
`https://wa.me/91XXXXXXXXXX` (replace with a real number before launch).

Reviews in `src/data/reviews.ts` are clearly fictional placeholders
("Sample gym owner, Bhubaneswar" etc.). Every entry carries `isSample: true`,
the section and every card carry a visible "Sample feedback, placeholder"
label, and the module emits a `console.warn` while samples remain. Replace
with real reviews before launch — no invented numbers or results anywhere.

## Verification

- Dev server starts cleanly; all sections render at mobile (390×844) and
  desktop (1200×900) widths.
- Hero iframe loads `gym-hero.html`; the authored page initializes its
  Three.js scene (canvas present) and serves the new headline/subline/cards.
- WhatsApp button (`Contact`) opens `https://wa.me/91XXXXXXXXXX`; member
  WhatsApp links open personalized `wa.me` links.
- No page console errors. Full-page visual checks of hero motion and the
  phone mockup at arbitrary device pixel ratios were not performed in this
  environment.

## License

Unspecified. Add a license before publishing.
