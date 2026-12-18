# ROTHYAWI Site: Design Direction v3 ("Less AI, more human")

> **Instructions to the building agent:** The site at https://rothyawi-phi.vercel.app/ reads as heavily AI-generated: glossy, glowing, over-animated and centred on an illustrated logo. This brief **supersedes the visual and animation direction** in `rothyawi-landing-page-spec.md` and the colour/cursor decisions in `rothyawi-revisions-v2.md` where they conflict. **Content, copy, section order and form behaviour stay as they are** unless stated below. The name is **Stella Odebode**. No purple. No custom cursor.

---

## 1. What we're aiming for

A grounded, credible Nigerian NGO website: **flat colour blocks, strong typography, real photography, restrained motion**. It should feel like an organisation with real people and real work, not a product demo.

**Reference:** the "Charitize" charity template (HTML Codex), included as `Charitize.zip`. We take **layout and feel only**, not code or images (see §9).

### What makes the current site feel AI-made (remove these)
- Glowing/pulsing gold effects, sunburst rays, gradients and floating particles/leaves
- Big illustrated logo used as the hero centrepiece
- Glassmorphism, soft blurred cards, rounded "pill everything" styling
- 3D tilt cards, flip cards, magnetic buttons, intro curtain, marquee ticker, parallax everywhere
- Generic centred "Empower. Support. Transform." three-line hero
- Every section animated in a different way

---

## 2. Design language (borrowed from the template, adapted)

| Aspect | Template does | Our version |
|---|---|---|
| Shape | Sharp square corners, no pills | **Square or max 2px radius** on cards, buttons, images |
| Colour use | Flat blocks of deep teal-green and warm yellow, cream paper background | Flat blocks of deep green + **muted gold/ochre** + warm cream/white |
| Depth | Very soft shadow (`0 0 30px rgba(0,0,0,.05)`), no glows | Same: soft, neutral, low-opacity only |
| Type | Bold geometric display headings + clean body sans | Display: **Josefin Sans** 600/700; body: **Open Sans** 400/600 (Google Fonts, `display=swap`) |
| Section titles | Uppercase small label with thin lines either side, then a large bold heading | Same pattern, with thin **gold** lines |
| Decoration | Diagonal corner triangles in primary/secondary on banners | Same, in flat green and gold, used on 2 banners only |
| Imagery | Large, warm, real photographs | **Real photos only** (see §8). No illustrations |
| Layout | Top contact bar, sticky nav, split hero, statement band with play button | Keep this skeleton |

### Palette (final, replaces earlier tokens)
| Token | Hex | Use |
|---|---|---|
| `--green` | `#1F5A36` | Primary brand: nav accents, buttons, banners (a deep green like the template's teal, slightly warmer) |
| `--green-dark` | `#102B1C` | Footer, dark bands, text on gold |
| `--gold` | `#C9962B` | Muted ochre gold: statement band, buttons, small accents. Softer than the template's `#FFAC00` |
| `--cream` | `#FBF6E9` | Hero and alternating section background (paper feel, like the template's `#FDF8EA`) |
| `--white` | `#FFFFFF` | Cards, forms, main sections |
| `--ink` | `#16210F` | Body text |
| `--muted` | `#6B7280` | Secondary text |

- Gold fills allowed on **one** horizontal band and on primary buttons. Text on gold is `--green-dark`.
- Never place gold directly on bright green blocks of equal size (the earlier clash). Separate with white/cream.
- Optional very subtle paper texture on cream (≤4% opacity). Skip if unavailable.
- All text must meet WCAG AA.

---

## 3. The logo problem

The supplied logo is a glossy illustration whose style is the biggest AI "tell". **Do not remove it** (it's the client's official mark), but demote it:

1. **Navbar:** small logo (≈44px) in a white square plate on the left, next to a **typographic wordmark**: `ROTHYAWI` in Josefin Sans Bold, with the small line `Reach Out to the Helpless Youth and Women Initiative` beneath.
2. **Hero:** no logo. A photo takes that space (§4).
3. **Footer:** small logo on a white plate plus the wordmark.
4. **Favicon / OG image:** use a clean "R" monogram or the wordmark on flat green, not the illustration.
5. Add to `PLACEHOLDERS.md`: *"Consider commissioning a simpler, flat logo from a human designer; the current one weakens the site's credibility."*

---

## 4. Page structure (template-inspired)

Keep the content from the original spec. Rebuild the layout like this:

1. **Top bar** (desktop only, flat `--green-dark`): email, Instagram handle, phone/WhatsApp placeholder, address placeholder, each with a small icon.
2. **Navbar** (white, sticky, shadow on scroll): wordmark left; links About, Mission & Vision, Focus Areas, Videos, Programmes, Scholarship, Contact; **Donate** button (solid gold) right. Mobile: simple slide-down menu.
3. **Hero** (cream background, split layout):
   - Left: small gold label `Reach Out to the Helpless Youth and Women Initiative`; large bold headline; one short paragraph; two buttons (**Donate Now** gold, **Get Involved** green).
   - Right: one large **real photo** in a square-cornered frame with a small offset border/shadow block behind it.
   - Proposed headline (client may change): **"Together, we help youths and women stand on their own."** Subtext: the existing "A society that thrives on excellence starts with hope, skills, and opportunity for every youth and woman."
   - The tagline `…Empower, Support, Transform` moves to the statement band.
4. **Statement band** (flat gold, full width): a square play button on the left that opens Video A in a modal, a one-line statement in `--green-dark`: *"Empower, Support, Transform: restoring hope, building skills, creating sustainable pathways."* and a green "Scroll down" tab on the right.
5. **About:** two columns. Left: an **offset photo collage** (two photos, one overlapping, with white corner notches like the template's `about-img`). Right: small label "About Us", heading, the existing About copy, a short checklist (✓ Scholarships and awards for brilliant students · ✓ Skills and vocational programmes for youth · ✓ Strengthening the family), and a gold box with a "Donate Now" button.
6. **Mission & Vision:** two **flat cards side by side**, no flipping. Mission on `--green` with white text, Vision on `--cream` with green text, thick top border in gold. Use the verbatim texts.
7. **Focus Areas** ("What we do"): 6 service tiles in a 3×2 grid like the template's "service-item": square coloured icon block (green or gold, alternating), title, short card line, "Read more →" link with a thin line extending after it. Use the approved copy (card line + expanded text). Expanding opens a simple accordion or modal; no 3D effects.
8. **Why us / numbers band** (`--green` with a 2×2 gold/green tile grid of counters, like the template): **hidden until the client supplies real figures** (`showImpact: false`).
9. **Causes / Programmes:** cards like the template's donation cards: photo on top, a small tag, title, short description, and (only if real figures exist) a thin progress bar. Placeholder until supplied.
10. **Corner-triangle banner** ("Our door is always open to people who want to support each other"): cream background with a gold triangle top-left and green triangle bottom-right, two buttons (Donate Now / Join Us Now).
11. **Videos:** two cards with photo thumbnails and square play buttons, opening the modal player. Facebook fallback logic from the original spec stays.
12. **Scholarship spotlight:** a flat `--green-dark` band with white headline, gold thin line, and a gold CTA. No sparkles.
13. **Get Involved (Donate / Volunteer / Partner):** simple tabs, square inputs, amount selector as a joined button group (like the template's donate form). Payment details still placeholders.
14. **Team / Founder:** one section with **Stella Odebode** and any leadership once the client supplies names, photos and roles (placeholder cards until then). **Do not copy the template's team members.**
15. **Testimonials:** a plain fade carousel. **Placeholder only**; hide the section if no real testimonials are supplied.
16. **Newsletter strip** (optional): single email field. Only include if the client wants it.
17. **Contact:** form left, details right (existing behaviour).
18. **Footer:** `--green-dark` with a faint photo background at low opacity, columns: About, Contact, Quick Links, Gallery (6 small photos, placeholders). Bottom bar with copyright and "A Stella Odebode Initiative project".

---

## 5. Motion (restrained and consistent)

One system only, like the template's WOW/animate.css feel:

- **Scroll reveal:** elements fade up 20px over ~0.6s, once. Same easing everywhere. Stagger grids by ~80ms.
- **Counters** count up once (if shown).
- **Progress bars** fill once on view (if shown).
- **Buttons:** colour transition ~0.3s on hover. No scale, glow or magnetic effects.
- **Navbar:** becomes sticky with a soft shadow on scroll.
- **Video modal:** simple fade/scale.
- **Back-to-top:** small square gold button after 300px.
- **Hero:** photo fades in; optionally a very slow, subtle zoom (≤5%). Nothing else.
- Respect `prefers-reduced-motion` (disable all of the above except instant state changes).

**Remove entirely:** intro curtain, particles, sunburst, marquee, 3D tilt, flip cards, magnetic buttons, mouse parallax, scroll-scrubbed word highlight, pinned scroll sections, confetti, custom cursor. Keep a simple success message on forms (a check icon and text).

---

## 6. Typography & spacing
- H1 `clamp(2.4rem, 5vw, 4.5rem)`, bold Josefin Sans, tight leading (1.1), sentence case.
- Section labels: uppercase, small, letter-spaced, flanked by thin gold lines.
- Generous vertical rhythm (≈96px sections desktop, 64px mobile). Max content width ~1200px.
- Body 16–18px Open Sans, line height 1.7.

---

## 7. Copy rules
- Keep approved copy (About, Mission, Vision, Focus Areas card lines and expanded text).
- Keep the placeholders for any facts the client hasn't supplied. **Do not invent** stats, testimonials, team members or project results.
- Avoid filler marketing phrases. Short, plain sentences.

---

## 8. Photography (the single biggest improvement)
The site will still feel generic without real photographs. Ask the client for:
- 8–12 photos from real ROTHYAWI activities (youths, women, events, scholarship presentations), **with consent from people pictured and guardians for minors**
- A portrait of Stella Odebode and other leaders
- Video files for the two Facebook videos (preferred over embeds)

Until then, use clearly labelled **neutral grey placeholder frames** (`[PLACEHOLDER: photo]`), not AI-generated images and not stock photos of people. List every photo slot in `PLACEHOLDERS.md`.

---

## 9. Template licence: important
Charitize is a free HTML Codex template under CC BY 4.0 with an **attribution requirement**: the "Designed by HTML Codex" credit/backlink must **not** be removed if any of its code or CSS is used. Also, its photos are demo stock images and must **not** be reused.

Therefore:
- **Rebuild everything in the existing Next.js/Tailwind codebase** using the layout ideas above. Do not copy the template's HTML, CSS, JS or images.
- If any template code is copied after all, keep the credit link in the footer exactly as the licence requires, and tell the client.
- Do not use any template photos, fake testimonials, team members or figures.

---

## 10. Acceptance checklist
- [ ] No gradients, glows, particles, glass blur, 3D tilt, flip cards, marquee, intro curtain or custom cursor remain
- [ ] Square-cornered, flat-colour design using only the §2 palette; no purple/pink
- [ ] Hero is headline + real photo slot, **not** the logo
- [ ] Logo appears small on white plates (nav, footer); wordmark is typographic
- [ ] Sections follow the §4 structure and use the approved copy
- [ ] One consistent, subtle scroll-reveal animation; `prefers-reduced-motion` respected
- [ ] Mission and Vision are flat cards with verbatim text
- [ ] "Stella Odebode" used everywhere; zero matches for "Adebod"
- [ ] Impact numbers and testimonials hidden unless real data is supplied
- [ ] No template code or images used (or credit retained if code was used)
- [ ] Lighthouse targets from the original spec still met; build passes without type/lint errors
- [ ] `PLACEHOLDERS.md` updated with photo slots, team details, logo recommendation
