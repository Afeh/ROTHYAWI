# ROTHYAWI Landing Page: Build Specification

> **Instructions to the building agent:** Build exactly what is described below. Where this document gives copy, use it verbatim. Where it says `[PLACEHOLDER]`, render clearly styled placeholder content that is trivially replaceable from a single content file (see §4). **Never invent facts** (statistics, names, testimonials, bank details, dates, addresses, partner logos). If something is unknown, use a placeholder and list it in a `PLACEHOLDERS.md` file at the repo root.

---

## 1. Project Summary

| Item | Value |
|---|---|
| Organisation | **ROTHYAWI**: Reach Out to the Helpless Youth and Women Initiative |
| Convened by | The Stella Odebode Initiative |
| Type | Non-governmental organisation (NGO), Nigeria |
| Tagline | *…Empower, Support, Transform* |
| Email | rothyawi@gmail.com |
| Instagram | @rothyawi |
| Deliverable | Single-page, highly interactive, animation-rich marketing/charity landing page |
| Primary goals | (1) Communicate who ROTHYAWI is and what it does, (2) build trust and emotional connection, (3) convert visitors into **donors, volunteers, partners, and scholarship enquirers**, (4) drive follow/contact |
| Primary audience | Nigerian donors and well-wishers (diaspora included), volunteers, corporate/NGO partners, prospective beneficiaries (youth, women, families, students) |

**Naming note:** the logo reads "Reach Out to Helpless Women and Youth Initiative", while the video transcript reads "Reach Out to the Helpless Youth and Women Initiative". Use **"Reach Out to the Helpless Youth and Women Initiative"** in body copy and the short form **ROTHYAWI** everywhere else. Keep the logo image untouched. Flag this inconsistency in `PLACEHOLDERS.md` for the client to confirm.

---

## 2. Source Assets (provided)

Files in `/mnt/user-data/uploads/` (copy into `/public/assets/`):

| File | Description | Use |
|---|---|---|
| `logo.jpeg` | Circular emblem: green ring with gold border and stars; text "REACH OUT TO HELPLESS / WOMEN AND YOUTH INITIATIVE"; illustration of a woman in a purple headwrap flanked by a girl (pink top, braids) and a boy (green shirt), with a green open hand beneath and a sunburst behind; purple ribbon reading "…Empower, Support, Transform" | Navbar, hero, footer, favicon, OG image. Remove the white background (see §3.4) |
| `Mission.jpeg` | Sage-green card, "MISSION" heading with two bullets (verbatim copy in §5.3) | Reference for copy and styling; **re-create as live HTML, do not embed the image** |
| `Vision.jpeg` | Sage-green card, "VISION" heading with paragraph (verbatim copy in §5.3) | Same as above |
| `transcript_from_video.txt` | Voice-over transcript of the organisation's intro video | Source for About copy (§5.2) |

**Videos (Facebook):**
- Video A: `https://www.facebook.com/share/r/1A6GxxQAqQ/`
- Video B: `https://www.facebook.com/share/r/1CtPHg4gTo/`

Facebook `share/r/` links usually do **not** embed directly and may require login. Implementation (in this order of preference):
1. **Best:** the client supplies the MP4 files. Host them locally or on a CDN, compress to 720p H.264, generate poster images, and use a custom `<video>` player.
2. Resolve each link to its canonical `facebook.com/.../videos/<id>` URL and embed via the Facebook Video Plugin (`https://www.facebook.com/plugins/video.php?href=<encoded-url>&show_text=false`), lazy-loaded.
3. **Fallback (always implement):** a poster card with a play button that opens the original Facebook link in a new tab (`rel="noopener noreferrer"`).

Wrap each video in the component in §6.6 so any of the three modes works from config.

**Note:** I (the spec author) could not view the Facebook videos. Anything stated about them here comes only from the transcript. Do not invent video descriptions; use `[PLACEHOLDER: video title]` and a generic caption until supplied.

---

## 3. Brand & Design System

### 3.1 Colour palette (sampled from supplied assets; define as CSS variables / Tailwind tokens)

| Token | Hex (approx.) | Usage |
|---|---|---|
| `--forest` | `#1E5E2E` | Primary brand green (logo ring), buttons, headings on light |
| `--sage` | `#82A672` | Section backgrounds (Mission/Vision cards), soft panels |
| `--deep-green` | `#1F3A14` | Body text on sage, footer background |
| `--cream` | `#F0FFD6` | Light text on green, highlights |
| `--purple` | `#6B2A8C` | Accent (logo ribbon and headwrap): secondary CTAs, badges |
| `--gold` | `#E8B923` | Accent (logo border/stars): highlights, sparkles, donate CTA glow |
| `--pink` | `#E8679C` | Small accent only (illustrations, hover details) |
| `--paper` | `#FBFAF5` | Default page background (warm off-white) |
| `--ink` | `#16210F` | Primary text on light |

Verify exact values by sampling the supplied images; adjust the tokens if they differ. Ensure **WCAG AA contrast** for all text. Do not put cream text on sage at small sizes (use `--deep-green` on sage, as in the Mission/Vision cards).

### 3.2 Typography
- **Display/headings:** a high-contrast elegant serif similar to the "MISSION"/"VISION" headings (use **Playfair Display** or **DM Serif Display**, via Google Fonts, `display=swap`).
- **Body/UI:** a geometric sans similar to the card body text (**Poppins**, weights 400/500/600).
- **Accent/tagline:** an italic serif (Playfair Display Italic) for "…Empower, Support, Transform".
- Fluid type scale using `clamp()`. Hero H1 roughly `clamp(2.5rem, 7vw, 6rem)`.

### 3.3 Tone & imagery
Warm, hopeful, dignified, community-led. Avoid pity-driven or exploitative imagery and language; emphasise **agency, restoration, and opportunity**. Use illustration, abstract organic shapes (leaves, hands, sunbursts, adire/ankara-inspired patterns as subtle SVG textures), and the logo's illustrative style. Use no stock photos of identifiable real people unless supplied by the client. If photo slots are needed, use `[PLACEHOLDER: photo]` blocks.

### 3.4 Logo handling
- Create a transparent-background PNG/WebP/SVG version of `logo.jpeg` (remove the white and the stray edge artefact on the right side).
- Generate favicon set (32, 180, 192, 512) and an OG image (1200×630) with the logo on `--forest` or `--sage`.
- The logo must never be stretched or recoloured.

---

## 4. Tech Stack & Architecture

Recommended (change only with good reason and document why):

- **Framework:** Next.js (App Router) + TypeScript, static export friendly (`output: 'export'` if there are no server routes; otherwise deploy to Vercel)
- **Styling:** Tailwind CSS with the tokens above
- **Animation:**
  - **Framer Motion** for component-level/entrance/hover/layout animation
  - **GSAP + ScrollTrigger** for scroll-driven storytelling (pinning, scrubbing, parallax)
  - **Lenis** for smooth scrolling
  - **Lottie (lottie-react)** only if a supplied file exists; otherwise use SVG/CSS
  - Optional: **tsParticles** (light config) for floating leaf/sparkle particles; **canvas-confetti** for donation/form success
- **Forms:** React Hook Form + Zod; submit to `/api/contact` (Resend/Nodemailer to rothyawi@gmail.com) **or** Formspree as a no-backend option. Make the provider swappable through env vars.
- **Icons:** lucide-react
- **Content:** all copy, links, stats, and placeholders live in `src/content/site.ts` (single typed object) so the client can edit without touching components.

### Folder skeleton
```
src/
  app/ (layout.tsx, page.tsx, api/contact/route.ts)
  components/
    layout/ (Navbar, Footer, ScrollProgress, CursorFollower, MobileMenu)
    sections/ (Hero, Marquee, About, MissionVision, Focus, Impact, Videos, Programs, GetInvolved, Scholarship, Contact)
    ui/ (Button, MagneticButton, RevealText, Counter, FlipCard, VideoCard, Modal, Toast)
  content/site.ts
  lib/ (animations.ts, utils.ts)
public/assets/ (logo.*, patterns/, videos/, posters/)
PLACEHOLDERS.md
README.md
```

---

## 5. Content (use verbatim)

### 5.1 Hero
- **Eyebrow:** `Reach Out to the Helpless Youth and Women Initiative`
- **Headline (animated word-by-word):** `Empower. Support. Transform.`
- **Sub-headline:** `A society that thrives on excellence starts with hope, skills, and opportunity for every youth and woman.`
- **Primary CTA:** `Donate` → scrolls to §5.8 Get Involved (donation card)
- **Secondary CTA:** `Watch our story` → opens the video modal (Video A)
- **Tertiary link:** `Become a volunteer`

### 5.2 About (derived from the supplied transcript; keep wording faithful)
> The Stella Odebode Initiative, convener of the Reach Out to the Helpless Youth and Women Initiative, is a non-governmental organisation in Nigeria with a mission to provide a network resource centre that promotes youth programmes to engage in educational and vocational acquisition.
>
> The initiative also looks out for the family, as it aims to strengthen the family as a social institution. It also renders assistance to indigent but brilliant students by offering scholarships and awards.
>
> The Reach Out to the Helpless Youth and Women Initiative is born out of the desire to have a society that thrives on excellence.

(Using British spelling "organisation/centre/programmes" for Nigerian English. Keep consistent site-wide.)

### 5.3 Mission & Vision (verbatim from the supplied images)

**MISSION**
- To empower helpless youths & women through Education, Skills Acquisition, Advocacy and Economic empowerment programs, that promote Self-reliance, social inclusion, and Sustainable development
- Restoration of hope, building skills and creating sustainable pathways in the society

**VISION**
> To build a society where helpless youths and women are empowered, protected, and supported to become confident and self-reliant with opportunities to thrive and reach full potentials

Keep the original wording. Only fix the missing space after "protected," if desired and note it.

### 5.4 Focus Areas (derived strictly from the mission and transcript; do not add programmes not listed)
1. **Education**: scholarships and awards for indigent but brilliant students
2. **Skills Acquisition**: vocational and educational programmes for youth through a network resource centre
3. **Advocacy**: standing up for helpless youths and women
4. **Economic Empowerment**: pathways to self-reliance
5. **Family Strengthening**: strengthening the family as a social institution
6. **Restoration of Hope & Social Inclusion**: sustainable pathways in society

Each card: icon, title, one-line description (use only the phrasing above or minor rewording), and a "Learn more" micro-interaction that expands details with `[PLACEHOLDER: programme details]`.

### 5.5 Impact Counters
Four animated counters. **All numeric values are `[PLACEHOLDER]`** (e.g. `0000`) and the section must be hideable with a config flag `showImpact: false` until real figures are supplied. Suggested labels: `Youths reached`, `Women supported`, `Scholarships awarded`, `Programmes held`.

### 5.6 Videos
Section title: `See Our Work`. Two `VideoCard`s (Video A, Video B), titles `[PLACEHOLDER]`.

### 5.7 Programmes / Gallery / Updates
A horizontally scrollable, drag-enabled card rail. Content `[PLACEHOLDER: programme or event cards]` with title, date, tag, and image slot. Provide 4 placeholder cards.

### 5.8 Get Involved
Three cards (tabs on mobile):
- **Donate:** copy `Every contribution restores hope.` Amount chips (`₦2,000`, `₦5,000`, `₦10,000`, `Custom`) with a monthly/one-time toggle. Because **no payment details were provided**, the button opens a modal showing `[PLACEHOLDER: bank name / account name / account number]` with a one-tap "copy" button. Structure the code so Paystack/Flutterwave can be added later by changing config.
- **Volunteer:** short form (name, email, phone, area of interest, message)
- **Partner / Sponsor:** short form (organisation, contact person, email, message)

### 5.9 Scholarship Spotlight
Headline: `Brilliant minds should never be stopped by lack of means.` Body: `ROTHYAWI renders assistance to indigent but brilliant students by offering scholarships and awards.` CTA: `Enquire about scholarships` (opens a pre-filled contact form with subject "Scholarship enquiry"). No eligibility criteria, dates, or amounts unless supplied (`[PLACEHOLDER]`).

### 5.10 Contact & Footer
- Email: `rothyawi@gmail.com` (mailto + copy-to-clipboard)
- Instagram: `@rothyawi` → `https://instagram.com/rothyawi` (confirm the handle in `PLACEHOLDERS.md`)
- Facebook: link to be supplied `[PLACEHOLDER]`
- Address / phone / WhatsApp: `[PLACEHOLDER]`
- Contact form (name, email, subject, message) with a success state
- Footer: logo, tagline, quick links, socials, `© {year} ROTHYAWI. All rights reserved.`, `A Stella Odebode Initiative project`

---

## 6. Page Structure, Interactions & Animations

Single page, anchor navigation. Order:

`Navbar → Hero → Marquee → About → Mission & Vision → Focus Areas → Impact → Videos → Programmes → Scholarship → Get Involved → Contact → Footer`

### 6.1 Global behaviours
- **Smooth scrolling** (Lenis) with anchor offset for the sticky navbar.
- **Scroll progress bar** at the top in `--gold`.
- **Navbar:** transparent on hero, then compacts into a blurred-glass bar on scroll; hides on scroll down, reveals on scroll up; active-section highlighting via IntersectionObserver; always-visible **Donate** button with a subtle pulse glow.
- **Custom cursor follower** (desktop/pointer: fine only): a soft gold ring that expands over interactive elements and shows "Play" on videos. Disabled on touch.
- **Magnetic buttons** on primary CTAs (desktop only).
- **Section transitions:** organic curved SVG dividers between sections (wave/leaf shapes) that morph slightly on scroll.
- **Page load:** a brief (≤1.8s) intro: logo fades/scales in, the gold ring draws itself (stroke-dashoffset), tagline types out, then the curtain splits to reveal the hero. Skippable, shown once per session (`sessionStorage`).
- **Back-to-top** button appears after the hero.

### 6.2 Hero
- Full viewport, gradient from `--forest` to `--deep-green` with a soft radial gold sunburst echoing the logo's rays, slowly rotating.
- Headline words reveal staggered (mask slide-up). "Transform." has an animated gold underline/brush stroke.
- Logo emblem on the right (desktop) or above the headline (mobile): gentle floating loop plus **mouse-parallax tilt** (±8°). Layered floating leaf/sparkle particles at different parallax depths.
- A scroll cue (animated chevron/hand icon) at the bottom.
- On scroll, the hero content parallaxes and fades while the next section slides over it.

### 6.3 Marquee
Infinite horizontal ticker of values on a `--purple` band: `Education • Skills • Advocacy • Economic Empowerment • Family • Hope • Self-reliance • Social Inclusion • Sustainable Development`. Pause on hover; direction reverses with scroll direction.

### 6.4 About
- Split layout: sticky left column with the heading, scrolling right column with the paragraphs.
- Paragraph text uses **scroll-scrubbed word highlighting** (words go from 25% opacity to 100% as you scroll).
- Decorative SVG hand-and-leaf illustration that draws itself on view.

### 6.5 Mission & Vision (signature interaction)
- Two large **3D flip cards** (tap/click/hover) recreating the supplied designs: sage background, cream serif heading, deep-green body, the thin divider rules, "ROTHYAWI" label top-left, and the email bottom-right.
- Default front: just the heading ("MISSION" / "VISION") with an icon; back: the full text. On mobile, stack them and flip on tap, with an accessible "Show text" button (keyboard operable, `aria-pressed`).
- Alternative on desktop: a pinned GSAP section where the Mission card slides away to reveal the Vision card as you scroll. Pick one; do not combine.

### 6.6 Focus Areas
- 6 cards in a responsive grid (3×2 desktop, 2×3 tablet, 1×6 mobile).
- Cards: stagger-in on scroll; **3D tilt + glare** on hover; icon animates (draw-in SVG); click expands into a modal/drawer with details (`[PLACEHOLDER]`), with a focus trap and Esc to close; use shared-element (layoutId) transition.

### 6.7 Impact counters
Count up when 40% visible (once), eased, with a gold sparkle burst at completion. Hide whole section via config flag.

### 6.8 Videos
- **VideoCard** component: poster, glassmorphic play button with pulse ring, hover scale, opens a **cinematic modal** (backdrop blur, scale-in) with the player (modes from §2). Esc/click-outside closes; pauses on close; returns focus to the trigger.
- Background of the section: subtle purple-to-forest gradient with floating shapes.

### 6.9 Programmes rail
Draggable horizontal carousel (Framer Motion drag, snap points), with progress indicator, arrow buttons, and keyboard support. Cards lift and tilt on hover.

### 6.10 Scholarship Spotlight
Full-width `--purple` section with a large quote-style headline. Animated graduation-cap/book SVG, a floating "sparkle" trail following the cursor within the section (desktop), and a prominent CTA with a shimmer sweep.

### 6.11 Get Involved
Tabbed cards (Donate / Volunteer / Partner) with animated sliding indicator and content cross-fade. Donation amount chips animate selection (spring). On successful form submit: confetti, a check-mark draw animation, and a toast. Validate with Zod and show inline errors (animated shake on error).

### 6.12 Contact & Footer
- Contact form on the left, details on the right with copy-to-clipboard micro-interactions (icon morphs into a check).
- Footer on `--deep-green`: large animated wordmark "ROTHYAWI" whose letters reveal on view, plus a "Back to top" hand-up icon.

### 6.13 Animation rules (important)
- **Respect `prefers-reduced-motion`:** disable parallax, particles, marquee, smooth-scroll, tilt, and counters-as-animation; fall back to simple fades or static states. Test this explicitly.
- Animate only `transform` and `opacity` where possible. No layout-thrashing animations.
- Keep durations 0.4–0.9s for UI, longer only for ambient loops. Use consistent easing: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Pause ambient loops and particles when the tab is hidden or the element is off-screen.
- Dynamically import heavy libraries (particles, confetti, Lottie) so the initial bundle stays lean.

---

## 7. Responsive, Accessibility, Performance, SEO

### Responsive
Mobile-first. Breakpoints 360 / 640 / 768 / 1024 / 1280 / 1536. **Most Nigerian traffic will be mobile on variable networks**, so the mobile experience is the primary one. All hover-only interactions need tap/keyboard equivalents.

### Accessibility (WCAG 2.2 AA)
Semantic landmarks, one `<h1>`, logical heading order, visible focus rings, skip-to-content link, alt text on all images (`alt="ROTHYAWI logo: a woman, girl and boy above an open hand"`), labelled form fields with error associations, modal focus trapping, no content conveyed by colour alone, captions/transcript link for videos (the supplied transcript can be used).

### Performance targets
Lighthouse (mobile): Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95. LCP < 2.5s on 4G. Use `next/image`, WebP/AVIF, lazy loading, font subsetting, and no layout shift (reserve space for media). Total initial JS ideally < 200 KB gzipped.

### SEO & sharing
- `<title>`: `ROTHYAWI | Reach Out to the Helpless Youth and Women Initiative, Nigeria`
- Meta description: `ROTHYAWI empowers helpless youths and women in Nigeria through education, skills acquisition, advocacy and economic empowerment. Empower, Support, Transform.`
- Open Graph + Twitter cards using the OG image; `lang="en-NG"`; JSON-LD `NGO`/`Organization` schema (name, logo, email, sameAs social links; omit unknown fields); `sitemap.xml`; `robots.txt`.

---

## 8. Forms & Backend Behaviour

- Three forms: Contact, Volunteer, Partner (plus the scholarship enquiry as a pre-filled Contact variant).
- Server route validates with the same Zod schemas, rate-limits per IP, includes a hidden honeypot field, and sends an email to `rothyawi@gmail.com` through the configured provider. Secrets via `.env` only (`.env.example` provided). Never commit keys.
- Return friendly success/error states. Do not store personal data beyond the email delivery.
- Add a short privacy note beneath forms: `We use your details only to respond to your message.`

---

## 9. Deliverables & Acceptance Checklist

**Deliver:** source code, `README.md` (setup, scripts, how to edit content, how to swap video modes, how to deploy), `.env.example`, `PLACEHOLDERS.md`.

**Done when:**
- [ ] All sections in §6 render, with the specified animations, on mobile and desktop
- [ ] Mission and Vision text matches §5.3 exactly
- [ ] No invented facts anywhere; every unknown is a styled `[PLACEHOLDER]` and is listed in `PLACEHOLDERS.md`
- [ ] Both videos work through at least the fallback (open the original link) and are configurable for the other modes
- [ ] `prefers-reduced-motion` verified
- [ ] Keyboard-only navigation works across menus, modals, flip cards, carousel, forms
- [ ] Lighthouse targets in §7 met (report included in README)
- [ ] The logo has a transparent background; favicons and OG image are generated
- [ ] Forms validate and deliver (or are clearly stubbed with a documented switch)
- [ ] Builds without type or lint errors

---

## 10. Open Questions to Resolve Later (do not block the build)

1. Confirm the official organisation name wording (see §1 naming note).
2. Real impact figures, programme list, dates, and eligibility criteria for scholarships.
3. Donation method: bank details vs Paystack/Flutterwave account.
4. Original video files (preferred) and titles/captions.
5. Real photos of programmes (with consent), partner/sponsor logos, testimonials.
6. Physical address, phone/WhatsApp, Facebook page URL, confirmation of the Instagram handle.
7. Custom domain name.
