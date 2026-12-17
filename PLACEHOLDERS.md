# PLACEHOLDERS & Open Items

Every unknown is shown on the page as a styled `[PLACEHOLDER: …]` block and is listed here.
Nothing on the site is invented. All placeholders live in **`src/content/site.ts`** — edit
that file, not the components.

## 1. Naming inconsistency (needs client confirmation)

- The supplied **logo** reads: “Reach Out to **Helpless Women and Youth** Initiative”.
- The **video transcript** reads: “Reach Out to the **Helpless Youth and Women** Initiative”.

The page uses **“Reach Out to the Helpless Youth and Women Initiative”** everywhere in body
copy, and **ROTHYAWI** as the short form. The logo image is untouched.
**Action:** ask the client which wording is official.

## 2. Spelling choice (made during the build)

- British spelling is used site-wide (*organisation, centre, programmes*), following the
  spec. Note that the Mission text still keeps the original American spelling
  “programs” because it is reproduced verbatim.
- Vision text: the missing space after “protected,” was fixed to
  “protected, and supported”. Nothing else was changed.

## 3. Content placeholders

| Where | Placeholder | In `site.ts` |
|---|---|---|
| Focus Areas — expanded modal | `[PLACEHOLDER: programme details]` (all 6 areas) | `focus.areas[].details` |
| Impact counters | Hidden by flag `showImpact: false`; values show as `0000` | `impact.showImpact`, `impact.counters` |
| Impact note | `[PLACEHOLDER: impact figures]` | `impact.note` |
| Videos — titles | `[PLACEHOLDER: video title]` (Video A, Video B) | `videos.items[].title` |
| Videos — captions | `[PLACEHOLDER: video caption]` | `videos.items[].caption` |
| Videos — thumbnails | Styled poster placeholder `[PLACEHOLDER: video thumbnail]` (also `[PLACEHOLDER: video title]`/caption on the cards) | `videos.items[].cardPoster` |
| Programmes rail | 4 cards: `[PLACEHOLDER: programme title]`, `[PLACEHOLDER: date]`, `[PLACEHOLDER: tag]`, `[PLACEHOLDER: programme or event summary]`, `[PLACEHOLDER: photo]` | `programmes.cards` |
| Programmes intro | `[PLACEHOLDER: programme or event cards]` | `programmes.intro` |
| Scholarship | `[PLACEHOLDER: eligibility criteria, dates and award amounts]` | `scholarship.note` |
| Donate — bank details | `[PLACEHOLDER: bank name]`, `[PLACEHOLDER: account name]`, `[PLACEHOLDER: account number]`, plus the modal note | `getInvolved.donate.bank`, `getInvolved.donate.modalNote` |
| Contact details | `[PLACEHOLDER: Facebook page link]`, `[PLACEHOLDER: physical address]`, `[PLACEHOLDER: phone number]`, `[PLACEHOLDER: WhatsApp number]` | `contact.facebookUrl`, `contact.address`, `contact.phone`, `contact.whatsapp` |
| Footer | `[PLACEHOLDER: Facebook page link]` | `contact.facebookUrl` |

## 4. Open questions (do not block the build)

1. Official organisation name wording (see §1 above).
2. Real impact figures, programme list, dates, and scholarship eligibility criteria / amounts.
3. Donation method: confirm bank details, **or** supply a Paystack / Flutterwave payment link.
   The code supports this: set `provider` to `"paystack"` or `"flutterwave"` and add
   `paymentLink` in `site.ts` (`getInvolved.donate`).
4. Original video files (MP4, preferred) and real titles / captions.
   The code supports three modes: `"file"`, `"facebook"`, `"fallback"` (see README).
5. Real photos of programmes (with consent), partner / sponsor logos, testimonials.
6. Physical address, phone / WhatsApp number, Facebook page URL, confirmation of the
   Instagram handle (`@rothyawi`, linked to `https://instagram.com/rothyawi`).
7. Custom domain name — set `NEXT_PUBLIC_SITE_URL` in `.env` (the code currently uses
   `https://rothyawi.example` as a safe placeholder for sitemap / Open Graph URLs).
8. Contact form delivery provider — set `CONTACT_PROVIDER` + keys in `.env` (see README).

## 5. Assets generated from the supplied logo

- `public/assets/logo.png` / `logo.webp` — transparent background, stray right-edge
  artefact removed, not stretched or recoloured.
- `public/icons/` — `favicon-32.png`, `apple-touch-icon.png` (180), `icon-192.png`,
  `icon-512.png`; plus `src/app/icon.png` (48) used by Next.js as the favicon.
- `public/assets/og-image.png` — 1200×630, logo on forest green gradient.
- `public/assets/*-reference.jpeg` and `logo-original.jpeg` — the original supplied files,
  kept for reference only; they are **not** embedded in the page.
- Mission and Vision are live HTML, recreated from the supplied cards — the images are
  not embedded.
- Re-generate all derived assets with `node scripts/prepare-assets.mjs`.
