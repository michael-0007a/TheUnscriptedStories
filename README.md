# The Unscripted Stories

A lightweight, five-page Next.js site with black-and-yellow botanical branding, custom SVG flowers, and local portfolio photography.

## Run

Requires Node.js 20.9+.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Production: `npm run build`, then `npm start`.

## Pages

| Route         | Content                                                                 |
| ------------- | ----------------------------------------------------------------------- |
| `/`           | Hero, philosophy, one-time statement, selected stories, journal preview |
| `/stories`    | Featured stories and full photo journal with a fullscreen viewer        |
| `/about`      | Studio approach and testimonials                                        |
| `/experience` | Process and FAQs                                                        |
| `/contact`    | Detailed inquiry form, message preview, WhatsApp and email links        |

The investment section is removed. Navigation uses real Next.js page links. Shared navigation/footer live in the root layout; individual pages have their own title and canonical URL.

## Change the WhatsApp number

Edit **`content/contact.json` → `whatsappNumber`**. It currently contains `+917207420835`.

Keep the country code. Spaces and `+` are removed when generating links. The same setting controls the inquiry destination, direct contact links, footer, and structured data. Rebuild/redeploy for production changes to appear. No environment variable or secret is required for a public contact number.

The same file contains the email, Instagram URL, message greeting, event types, coverage choices, and budget options. `lib/inquiry.ts` controls the full message format.

## Inquiry flow

1. A visitor enters names, email, phone, occasion, coverage, dates (or flexible dates), destination, venue, guest count, events, budget, referral, and notes.
2. **Prepare my WhatsApp inquiry** validates the form and shows a formatted preview.
3. **Open WhatsApp** opens `https://api.whatsapp.com/send?phone=…&text=…` in a new tab. The visitor reviews and sends in WhatsApp; the site never sends automatically.
4. The visitor can also copy the message or open it in their email app. Editing details invalidates the old preview, so stale details cannot be sent.

No server submission, database, or WhatsApp Business API credentials are involved. Inquiry details are held only in page memory, then included in the external URL after the visitor chooses the relevant action. Direct phone/email links remain available without JavaScript.

## Content and components

- `content/site.json`: editorial sections, photos, navigation, and SEO.
- `content/pages.json`: editable page introductions.
- `content/contact.json`: one source for contact settings and form options.
- `components/Gallery.tsx`: responsive grid and keyboard-accessible native dialog; Escape, arrow keys, and focus restoration.
- `components/InquiryForm.tsx`: validated form and message preview.
- `components/PageIntro.tsx`, `SiteFooter.tsx`, `BrandLogo.tsx`, `BotanicalArt.tsx`: reusable site components.
- `app/site.css`: multi-page, mobile, form, gallery, and ultrawide styling.
- `app/brand.css`, `app/hero.css`, `app/globals.css`: branding, hero, and shared styling.
- `public/images/`: all 139 supplied portfolio photos. Only selected photos are loaded, with lazy loading below the fold.
- `public/brand/botanical-*.svg`: original vector spray, border, and bloom. Regenerate with `node build-botanicals.cjs`.

The logo is recreated as original SVG paths in public/brand/logo.svg. Its lettering draws as a signature before the hero vines grow. The intro runs on every full reload, can be skipped, and respects reduced motion. Poppins and Allura approximate the supplied type styling; font loading uses Google Fonts. The original HTML is retained only as a reference.

## Responsiveness and performance

Editorial layouts expand to 2560px on extra-wide screens. The gallery uses a normal, vertically scrolling grid; phones get a mixed-width layout and a full-frame image viewer. No pinned horizontal scroll, repeating marquee, loading overlay, GSAP, or Lenis remains. Most content is rendered statically; the menu, gallery viewer, and form are the interactive client components.

## Checks

```sh
npm run typecheck
npm run build
npm test
```

Playwright uses installed Edge with a separate production server on port 3100. Checks cover all five routes from 320px to 3440px, page navigation, the photo viewer, native FAQs, no-JavaScript reading, form validation, flexible dates, encoded messages, and later number changes. Tests inspect WhatsApp URLs without sending messages.

See `CLIENT_DETAILS.md` for remaining client content questions, including confirmed testimonials, email, Instagram, and original brand assets.


