# ROTHYAWI — Landing Page

Single-page marketing site for **ROTHYAWI** (Reach Out to the Helpless Youth and Women Initiative),
the non-governmental organisation working to empower youths and women in Nigeria.

Built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**, with **Framer Motion**
(one subtle scroll-reveal system only), **Lenis** smooth scrolling, **React Hook Form + Zod**,
and **lucide-react** icons. Fonts: **Josefin Sans** (display) and **Open Sans** (body).
Content lives in one file: `src/content/site.ts`.

The visual direction follows `rothyawi-redesign-v3.md`: flat colour blocks, square corners
(max 2px radius), strong typography, neutral grey photo placeholders, restrained motion.
Palette: green `#1F5A36`, green-dark `#102B1C`, gold `#C9962B`, cream `#FBF6E9`, white,
ink `#16210F`, muted `#6B7280`. No gradients, glows, particles, flip cards, tilt, marquee,
intro curtain, confetti or custom cursor.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in what you have (optional for local dev)
npm run dev                  # http://localhost:3000
```

Scripts:

| Script | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build (type-checks too) |
| `npm run start` | Run the production build |
| `npm run typecheck` | TypeScript check only (`tsc --noEmit`) |
| `node scripts/prepare-assets.mjs` | Re-generate the transparent logo, favicons and OG image from `logo.jpeg` |

---

## Editing content (no component changes needed)

Open **`src/content/site.ts`**. Everything the visitor reads is there:

- `hero`, `statement`, `about`, `missionVision`, `focus`, `impact`, `programmes`,
  `cornerBanner`, `videos`, `scholarship`, `getInvolved`, `team`, `testimonials`,
  `contactSection`, `footer`, `forms`, `nav`, `contact` (email, address, phone, socials).
- Real photo paths can be added to `hero.photo`, `about.photos`, `programmes.cards[].image`,
  `videos.items[].cardPoster` and `team.founder.photo`. Empty values show neutral grey
  placeholder frames.

Anything shown as `[PLACEHOLDER: …]` on the page must be confirmed and is listed in
[`PLACEHOLDERS.md`](./PLACEHOLDERS.md).

### Impact counters

Hidden by default (`impact.showImpact: false`). When real numbers arrive, set the values in
`impact.counters` (e.g. `value: 250`) and set `showImpact: true`. The `placeholder` string
(e.g. `"0000"`) is shown while the value is `0`. Counters count up once at 40% visibility.
The section renders as a green band with a 2×2 grid of gold and green tiles.

### Testimonials & team

Testimonials are hidden by default (`testimonials.showTestimonials: false` and an empty
`items` list). Add real quotes with name and role, then set `showTestimonials: true`.
`team` holds the confirmed founder (Stella Odebode) and placeholder cards for other leaders
until names, roles and photos are supplied.

### Videos — three modes

Each item in `videos.items` has a `mode`:

| Mode | Use it when | Required fields |
|---|---|---|
| `"file"` (best) | You host the MP4 (put it in `public/assets/videos/`, 720p H.264) | `src: "/assets/videos/video-a.mp4"`, optional `poster: "/assets/posters/…"` |
| `"facebook"` | You have a canonical `facebook.com/…/videos/<id>` URL | `facebookEmbedUrl: "https://www.facebook.com/…/videos/123…"` |
| `"fallback"` (default) | Nothing else is ready yet | `originalUrl` (already set to the two supplied share links) |

`originalUrl` is always kept so the modal can show “Open on Facebook”.
The fallback card always works: it opens the original Facebook link in a new tab.
Titles, captions and card posters are placeholders until supplied.

### Donation provider

`getInvolved.donate.provider`:

- `"bank"` (current) — the Donate button opens a modal with bank details (placeholders) and a
  one-tap **Copy account details** button.
- `"paystack"` / `"flutterwave"` — set `paymentLink` to your payment page URL. The Donate
  button then opens that link in a new tab. (Drop-in Paystack/Flutterwave inline checkout can
  be added inside `DonatePanel` in `src/components/sections/GetInvolved.tsx`.)

---

## Contact forms & email delivery

Three forms post to `/api/contact`:

- Contact (`type: "contact"`) — also used for the pre-filled “Scholarship enquiry” subject.
- Volunteer (`type: "volunteer"`).
- Partner / Sponsor (`type: "partner"`).

The route validates with the same Zod schemas used on the client (`src/lib/validation.ts`),
rate-limits per IP (5 submissions / 10 minutes), checks a hidden honeypot field, and sends
the message to `rothyawi@gmail.com`.

Choose a provider in `.env.local` (see `.env.example`):

```env
# Option A — Resend (recommended)
CONTACT_PROVIDER=resend
RESEND_API_KEY=re_...
CONTACT_TO_EMAIL=rothyawi@gmail.com
CONTACT_FROM_EMAIL=ROTHYAWI Website <hello@your-verified-domain.org>

# Option B — Formspree (no backend code to host)
CONTACT_PROVIDER=formspree
FORMSPREE_FORM_ID=xxxxxxxx

# Dev only: log submissions to the server console instead of sending
CONTACT_DEMO_LOG=1
```

If no provider is set, the API returns a clear “form is not connected yet — email us directly”
message. Personal data is only used to send the email; nothing is stored.

---

## Accessibility & reduced motion

- Flat green, muted gold, cream and white palette (no purple or pink). Gold fills are used
  only on primary buttons and the statement band; text on gold is green-dark. The logo image
  is not recoloured — it sits on small white plates in the navbar, footer and video fallback.
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `<h1>`, skip link,
  visible gold focus rings, labelled fields with error associations. Labels are green/ink
  with gold lines so small text meets AA contrast.
- The native system cursor is always visible; there is no custom cursor or trail.
- Dialogs (video, focus-area details, donation) trap focus, close on **Esc** and
  click-outside, lock page scroll, and return focus to the trigger. The mobile menu is a
  simple slide-down panel that closes on Esc and at desktop width.
- **`prefers-reduced-motion`**: Lenis smooth scroll, the fade-up reveal, the subtle hero
  photo zoom and counter animation are disabled. Framer Motion is also wrapped in
  `<MotionConfig reducedMotion="user">`. To check: enable “Reduce motion” in your OS (or
  DevTools → Rendering → Emulate CSS `prefers-reduced-motion`) and reload.
- Video modal links to `public/transcript.txt` (the supplied transcript).
- Forms show a simple check icon and message on success; no confetti.

## Performance & SEO

- `next/image` with AVIF/WebP, priority small logo, font `display: swap` via `next/font`.
- Favicons and the OG image use a clean “R” monogram / typographic wordmark on flat green.
- Metadata, Open Graph, Twitter card, `lang="en-NG"`, JSON-LD `NGO` schema,
  `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, favicons and 1200×630 OG image.
- Canonical, Open Graph, Twitter, sitemap, robots and JSON-LD URLs all use
  `NEXT_PUBLIC_SITE_URL` (defaults to `https://rothyawi-phi.vercel.app`). Set it to the real
  domain before launch.

### Lighthouse report

_To be filled in after the first deploy on the real domain (run Lighthouse in Chrome,
mobile preset, on the production build). Targets: Performance ≥ 85, Accessibility ≥ 95,
Best Practices ≥ 95, SEO ≥ 95, LCP < 2.5s on 4G._

Local production check:

```bash
npm run build && npm run start
# then run Lighthouse against http://localhost:3000
```

---

## Deploying

The site has one server route (`/api/contact`), so use a host that runs Next.js server code:

1. Push the repo to GitHub/GitLab.
2. Import it into **Vercel** (or Netlify / any Node host).
3. Add the environment variables from `.env.example` in the host dashboard.
4. Set `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy.

**Static export:** if you only need the Formspree option, you can add
`output: "export"` to `next.config.ts` and switch the forms to post directly to Formspree.
This is not enabled because the API route is the default and keeps provider choice open.

---

## Project structure

```
src/
  app/            layout.tsx, page.tsx, globals.css, api/contact/route.ts,
                  sitemap.ts, robots.ts, manifest.ts, icon.png
  components/
    layout/       Navbar (top bar + sticky nav + slide-down menu), Footer, BackToTop
    sections/     Hero, StatementBand, About, MissionVision, Focus, Impact, Programs,
                  CornerBanner, Videos, Scholarship, GetInvolved, Team, Testimonials,
                  Contact
    ui/           Button, Counter, VideoCard, Modal, Toast, Field, Placeholder,
                  SuccessCheck
    Providers.tsx Lenis smooth scroll + MotionConfig
  content/site.ts Single content object
  lib/            animations, hooks, scroll, bus, forms, utils, validation
public/
  assets/         logo.png/webp, og-image.png, favicon-32.png, transcript.txt, reference originals
  icons/          apple-touch-icon.png, favicon-32.png, icon-192.png, icon-512.png
scripts/
  prepare-assets.mjs  Builds the derived assets from logo.jpeg
PLACEHOLDERS.md
```

## Notes / decisions

- The v3 redesign rebuilt layout and motion in the existing Next.js/Tailwind codebase using
  layout ideas only. No HTML, CSS, JS or images from the Charitize template were copied, so
  no attribution credit is required.
- Removed completely: intro curtain, marquee, scroll progress bar, particles, sunburst,
  3D tilt, flip cards, magnetic buttons, parallax, scroll-scrubbed text, pinned sections,
  confetti, glass blur, gradients and gold glow/pulse effects.
- **GSAP** and **canvas-confetti** remain in `package.json` but are no longer imported.
- `tsconfig.json` / `next-env.d.ts` were adjusted by Next.js on first build.
- Scripts folder is for one-off asset generation; it is not part of the client bundle.
