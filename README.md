# ROTHYAWI — Landing Page

Single-page marketing site for **ROTHYAWI** (Reach Out to the Helpless Youth and Women Initiative),
convened by The Stella Odebode Initiative.

Built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**, with **Framer Motion**,
**GSAP** (installed, reserved for heavier scroll scenes), **Lenis** smooth scrolling, **React Hook Form + Zod**,
and **lucide-react** icons. Content lives in one file: `src/content/site.ts`.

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

- `hero`, `about`, `missionVision`, `focus`, `impact`, `videos`, `programmes`, `scholarship`,
  `getInvolved`, `contactSection`, `footer`, `forms`, `nav`, `contact` (email, Instagram, socials).

Anything shown as `[PLACEHOLDER: …]` on the page must be confirmed and is listed in
[`PLACEHOLDERS.md`](./PLACEHOLDERS.md).

### Impact counters

Hidden by default (`impact.showImpact: false`). When real numbers arrive, set the values in
`impact.counters` (e.g. `value: 250`) and set `showImpact: true`. The `placeholder` string
(e.g. `"0000"`) is shown while the value is `0`. Counters animate once at 40% visibility with a
gold sparkle at completion.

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

- Calm white, green and gold palette (no purple or pink); gold is used only as a small accent.
  The logo image is not recoloured — it sits on a white plate wherever it is over green.
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `<h1>`, skip link,
  visible gold focus rings, labelled fields with error associations.
- The native system cursor is always visible; there is no custom cursor or trail.
- Dialogs (video, focus-area details, donation, mobile menu) trap focus, close on **Esc** and
  click-outside, lock page scroll, and return focus to the trigger.
- Flip cards are real toggle buttons (`aria-pressed`); hidden faces are `inert` +
  `aria-hidden`, so screen readers only read the visible side.
- **`prefers-reduced-motion`**: Lenis smooth scroll, intro, particles, marquee loop, tilt,
  parallax, brush stroke and counter animation are all disabled.
  Framer Motion is also wrapped in `<MotionConfig reducedMotion="user">`. To check: enable
  “Reduce motion” in your OS (or DevTools → Rendering → Emulate CSS `prefers-reduced-motion`)
  and reload.
- Ambient CSS loops are paused when the tab is hidden or the marquee is off-screen.
- Video modal links to `public/transcript.txt` (the supplied transcript).
- Heavy optional libraries (`canvas-confetti`) are imported dynamically.

## Performance & SEO

- `next/image` with AVIF/WebP, priority logo, font `display: swap` via `next/font`.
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
    layout/       Navbar, MobileMenu, Footer, ScrollProgress, Intro, BackToTop
    sections/     Hero, Marquee, About, MissionVision, Focus, Impact, Videos, Programs,
                  Scholarship, GetInvolved, Contact
    ui/           Button, MagneticButton, RevealText, Counter, FlipCard, VideoCard, Modal,
                  Toast, Field, Placeholder, SuccessCheck, OrganicDivider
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

- **GSAP** is installed but the signature Mission/Vision interaction uses the 3D flip cards
  (the spec allowed flip cards *or* the pinned GSAP scene — they must not be combined).
- **lottie-react** and **tsParticles** were not added because no Lottie file was supplied and
  the hero particles are lightweight CSS/SVG/Framer elements, which keeps the bundle lean.
- `tsconfig.json` / `next-env.d.ts` were adjusted by Next.js on first build.
- Scripts folder is for one-off asset generation; it is not part of the client bundle.
