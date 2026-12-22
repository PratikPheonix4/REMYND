# GymRemind — Gym Portfolio Site

Static portfolio site for **GymRemind**, an automatic WhatsApp membership renewal reminder service for gyms.

- Members scan a QR card and fill a Google Form → details land in the gym's Google Sheet
- A daily n8n workflow sends WhatsApp reminders before each plan expires
- Gym owner gets a phone web app: member list, search, filters (expiring in 7 days / expired / fee pending), mark-paid button, renew button, one-tap WhatsApp link

## Tech stack

- Vite + React 19 + TypeScript
- Tailwind CSS (via `tailwindcss ^3`) + shadcn/ui-style components in `src/components/ui/`
- framer-motion for animations (`LazyMotion`, `MotionConfig`, `whileInView`, `cubicBezier`)
- Lucide React icons

## Scripts

| Script | What it does |
|--------|--------------|
| `npm run dev` | Start dev server (localhost:5173 by default) |
| `npm run build` | Type-check (`tsc -b`) then production build (`vite build`) |
| `npm run lint` | Run `oxlint` |
| `npm run preview` | Serve the production build locally |

## Project structure

```
src/
  main.tsx            # Entry point (StrictMode + App)
  App.tsx             # Layout: hero + 6 reveal-animated sections, sticky nav, skip link
  config/site.ts      # SINGLE SOURCE OF TRUTH — all copy, prices, contacts, links
  index.css           # Tailwind directives + CSS variables + font stacks (Inter, Newsreader)
  vite-env.d.ts       # Vite client types
  components/
    ui/button.tsx     # shadcn-style Button (cva variants, sizes, asChild/href)
    lib/utils.ts      # cn() helper (clsx + tailwind-merge)
    HowItWorks.tsx    # 4 steps from site config
    OwnerApp.tsx      # Phone-frame mockup, 3 tabs, search, filters, mark-paid toggle
    Pricing.tsx       # 2 pricing packs + Meta WhatsApp charge note
    Reviews.tsx       # 3 sample reviews (isSample: true, placeholder labels)
    FAQ.tsx           # Keyboard-usable accordion
    Contact.tsx       # WhatsApp button + email
  data/
    reviews.ts        # Review type + sample reviews
public/               # Static assets (add hero-man.webp here)
```

## Config editing guide (`src/config/site.ts`)

Everything visible on the site is in `src/config/site.ts`. Edit there instead of hunting through components:

| Section | What to change |
|---------|----------------|
| `site.name` / `site.tagline` | Brand name and tagline (nav, header) |
| `site.hero` | Hero headline (two lines), subtitle (use `\n` for line breaks), primary/secondary CTA labels and hrefs |
| `site.nav` | Navigation link labels and anchor hrefs |
| `site.navButtonLabel` / `site.navButtonHref` | Top-right nav button (default: WhatsApp link) |
| `site.ringCards` | The 6 hero ring cards (Scan / Saved / Remind / Renew / Track / Paid) |
| `site.trustCorner` / `site.calmCorner` | Small hero footer lines |
| `site.howItWorks` | 4 "how it works" steps (label + body) |
| `site.ownerApp` | Owner-app title/subtitle, tab names, and the fictional member list (name, status, paid, phone) |
| `site.pricing.packs[].includes` | Feature bullets per pack; `setup`/`monthly` prices |
| `site.pricing.metaNote` | Meta WhatsApp charge disclosure |
| `site.reviews` | Review cards — name, place, text, `isSample` |
| `site.faqs` | FAQ question/answer pairs |
| `site.contact` | Name, email, WhatsApp link for the Contact section |

### Pre-launch replacements (do before going live)

1. **WhatsApp number** — replace `91XXXXXXXXXX` in `src/config/site.ts` (`WHATSAPP_LINK` constant) with a real number.
2. **Reviews** — all 3 reviews are samples (`isSample: true`). Replace `src/data/reviews.ts` with real reviews; remove `isSample` and the build-time warning will disappear.
3. **Contact details** — replace `[Your name]` and `[Your name]@example.com` in `site.contact`.
4. **Hero image** — add `public/images/hero-man.webp` (download from your CDN) and reference it in the hero component (`src/components/ui/orbit-cards-hero.tsx` once the real hero source is provided).
5. **Owner app members** — the member list is fictional sample data; replace with real or clearly-labeled data.

## Accessibility & motion

- Skip-to-content link, keyboard-usable FAQ accordion (`aria-expanded` in sync), 44px tap targets on buttons, 4.5:1 contrast colors, `sr-only` focus styles.
- `MotionConfig reducedMotion="user"` — `prefers-reduced-motion` removes motion. framer-motion uses `transform` + `opacity` only; easing is `cubicBezier(0.2, 0.8, 0.2, 1)`.

## Notes

- All reviews are fictional samples marked `isSample: true` with visible "Sample feedback, placeholder" labels — do not present as real testimonials.
- Prices are illustrative (Rs amounts for India); replace with real pricing before launch.
- WhatsApp links use the placeholder `https://wa.me/91XXXXXXXXXX`.
- The real `orbit-cards-hero.tsx` component source was not included in the project brief paste; `src/App.tsx` currently uses a `HeroPlaceholder` built from `site.ts` copy. Supply the component source to swap it in.

## Deployment

`npm run build` outputs to `dist/`. Deploy the `dist/` folder to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.).
