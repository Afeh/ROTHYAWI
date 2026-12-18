# PLACEHOLDERS & Open Items

Every unknown is shown on the page as a styled `[PLACEHOLDER: …]` marker or a neutral grey
photo frame, and is listed here. Nothing on the site is invented. All content lives in
**`src/content/site.ts`** — edit that file, not the components.

## 1. Naming inconsistency (needs client confirmation)

- The supplied **logo** reads: “Reach Out to **Helpless Women and Youth** Initiative”.
- The **video transcript** reads: “Reach Out to the **Helpless Youth and Women** Initiative”.

The page uses **“Reach Out to the Helpless Youth and Women Initiative”** everywhere in body
copy, and **ROTHYAWI** as the short form. The logo image is untouched.
**Action:** ask the client which wording is official.

## 2. Spelling choice (made during the build)

- British spelling is used site-wide (*organisation, centre, programmes*), following the
  brief. The Mission text keeps the original American spelling “programs” because it is
  reproduced verbatim.
- Vision text: the missing space after “protected,” was fixed to
  “protected, and supported”. Nothing else was changed.

## 3. Logo recommendation

Consider commissioning a simpler, flat logo from a human designer. The current illustrated
logo weakens the site's credibility. It is kept because it is the client's official mark, but
it is now demoted: small on white plates in the navbar, footer and video fallback only. The
hero uses a photo slot instead. Favicons and the OG image use a clean “R” monogram and
typographic wordmark on flat green.

## 4. Content placeholders

| Where | Placeholder | In `site.ts` |
|---|---|---|
| Impact counters | Hidden by flag `showImpact: false`; values show as `0000` | `impact.showImpact`, `impact.counters` |
| Impact note | `[PLACEHOLDER: impact figures]` | `impact.note` |
| Hero photo | Neutral grey `[PLACEHOLDER: photo — ROTHYAWI activity with youths and women]` | `hero.photo`, `hero.photoAlt` |
| About photos (2) | Neutral grey `[PLACEHOLDER: photo]` frames | `about.photos`, `about.photoAlts` |
| Videos — titles | `[PLACEHOLDER: video title]` (Video A, Video B) | `videos.items[].title` |
| Videos — captions | `[PLACEHOLDER: video caption]` | `videos.items[].caption` |
| Videos — thumbnails | Neutral grey `[PLACEHOLDER: video thumbnail]` frames | `videos.items[].cardPoster` |
| Programmes rail | 4 cards: `[PLACEHOLDER: programme title]`, `[PLACEHOLDER: date]`, `[PLACEHOLDER: tag]`, `[PLACEHOLDER: programme or event summary]`, photo frame | `programmes.cards` |
| Programmes intro | `[PLACEHOLDER: programme or event cards]` | `programmes.intro` |
| Scholarship | `[PLACEHOLDER: eligibility criteria, dates and award amounts]` | `scholarship.note` |
| Donate — bank details | `[PLACEHOLDER: bank name]`, `[PLACEHOLDER: account name]`, `[PLACEHOLDER: account number]`, plus the modal note | `getInvolved.donate.bank`, `getInvolved.donate.modalNote` |
| Team — founder photo | `[PLACEHOLDER: portrait of Stella Odebode]` | `team.founder.photo` |
| Team — leadership (2 cards) | `[PLACEHOLDER: team member name and role]` + `[PLACEHOLDER: photo]` | `team.openings` |
| Footer — background photo | Footer is plain green-dark until a real faint background photo is supplied | Footer component |
| Footer — Gallery (6 tiles) | Icon-only `[PLACEHOLDER: photo]` tiles | `footer.gallerySlots` |
| Testimonials | Hidden by flag `showTestimonials: false`; no quotes supplied | `testimonials.showTestimonials`, `testimonials.items` |

## 5. Photography needed (the biggest improvement)

The site will still feel generic without real photographs. Ask the client for:

1. **8–12 photos** from real ROTHYAWI activities (youths, women, events, scholarship
   presentations), **with consent from people pictured and guardians for minors**
2. A **portrait of Stella Odebode** and photos plus roles for other leaders
3. A **footer background photo** and 6 small **gallery photos**
4. **Video files** for the two Facebook videos (MP4 preferred over embeds)

Until then the site uses neutral grey placeholder frames — not AI-generated images and not
stock photos of people.

## 6. Open questions (do not block the build)

1. Official organisation name wording (see §1 above).
2. Real impact figures, programme list, dates, and scholarship eligibility criteria / amounts.
3. Donation method: confirm bank details, **or** supply a Paystack / Flutterwave payment link.
   The code supports this: set `provider` to `"paystack"` or `"flutterwave"` and add
   `paymentLink` in `site.ts` (`getInvolved.donate`).
4. Original video files (MP4, preferred) and real titles / captions.
   The code supports three modes: `"file"`, `"facebook"`, `"fallback"` (see README).
5. Real photos of programmes (with consent), partner / sponsor logos, testimonials.
6. Team names, roles and photos for leadership cards.
7. Confirmation of the Instagram handle (`@rothyawi`, linked to
   `https://instagram.com/rothyawi`). The physical address, phone / WhatsApp number and
   Facebook page URL are supplied and set in `site.ts`.
8. Custom domain name — set `NEXT_PUBLIC_SITE_URL` in `.env` (the code currently defaults to
   `https://rothyawi-phi.vercel.app` for canonical, sitemap and Open Graph URLs).
9. Contact form delivery provider — set `CONTACT_PROVIDER` + keys in `.env` (see README).
10. Newsletter strip — optional, not built until the client asks for it.

## 7. Assets generated from the supplied logo

- `public/assets/logo.png` / `logo.webp` — transparent background, stray right-edge
  artefact removed, not stretched or recoloured. Used only on small white plates.
- `public/icons/` — clean “R” monogram on flat green: `favicon-32.png`,
  `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`; plus `src/app/icon.png` (48).
- `public/assets/og-image.png` — 1200×630, typographic wordmark on flat green with a gold
  line (no illustration).
- `public/assets/*-reference.jpeg` and `logo-original.jpeg` — the original supplied files,
  kept for reference only; they are **not** embedded in the page.
- Mission and Vision are live HTML, recreated from the supplied cards — the images are
  not embedded.
- Re-generate all derived assets with `node scripts/prepare-assets.mjs`.
