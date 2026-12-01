# The Unscripted Stories: redesign plan

**Direction:** a film-studio editorial look with cinematic motion. Black and gold stay, the logo stays, and the flowers stay, used with more restraint.
**Covers:** all 5 pages. Copy may be rewritten; you review it before it ships.
**Rules applied:** the impeccable rules (pbakaus): no eyebrow labels, no repeated templates, one motion idea carried through the whole site, and a proper reduced-motion version. The ponytail rule also applies: change only what makes the site better.

---

## 1. What's wrong today (found on desktop at 1440px and mobile at 390px)

| # | Flaw | Where |
|---|------|-------|
| 1 | Every section uses the same pattern: small yellow label, sans line, yellow script line. It happens 7 times, so the site reads as a template. | All sections |
| 2 | Nothing moves on scroll and nothing has depth. The site feels static. | Whole site |
| 3 | Four vines crowd the hero. They cover the "Always, unscripted." sign-off and the top-right note. | `Hero.tsx`, `hero.css` |
| 4 | Desktop shows the full nav row and a "Menu" button at the same time, so navigation appears twice. | `Navigation.tsx` |
| 5 | Low contrast: grey text over the photo in the hero, and tiny 10–11px uppercase labels everywhere. | `hero.css`, `site.css` |
| 6 | The yellow #f4cd42 is very loud and appears everywhere, so none of it stands out. | Global |
| 7 | Photos mix black-and-white and colour with no rule, which looks accidental. | Stories, Journal |
| 8 | On mobile the hero CTA row is cramped, flowers sit on top of the photo subject, and section spacing is uneven. | Mobile |
| 9 | The CSS is 6 stacked files (`globals`, `brand`, `hero`, `site`, `motion`, `refinements`) that override each other. There are also dead selectors (`#smooth-content #featured`, `#director`, `#method`) and `!important` overrides. | `app/*.css` |
| 10 | Fonts load from a render-blocking Google Fonts `<link>`, and `/favicon.ico` returns 404. | `layout.tsx` |
| 11 | The splash plays on every full reload, which is slow for repeat visitors. | `BrandIntro.tsx` |

## 2. Design system (built first, used by every page)

**Colour tokens** (one file, `app/tokens.css`):
- `--ink` #0b0a09: a warm near-black that replaces #050505
- `--ink-2` #141210: raised surfaces
- `--cream` #efe8dc: body text, so it isn't stark white
- `--gold` ≈ #d6ad55: a warmer, deeper gold for accents only (links, one CTA per screen, the signature script)
- Every text/background pair is checked against WCAG: at least 4.5:1 for body text, 3:1 for large text.

**Type** (loaded with `next/font`, self-hosted, no layout shift):
- Headlines: **Instrument Serif**, a high-contrast editorial serif for the cinematic feel
- Body and UI: **Manrope** in place of Poppins, sharper and easier to read
- **Allura** script: kept only for 2–3 signature moments (hero accent, footer sign-off)
- Fluid sizes using `clamp()`. Body text at least 16px. Lines 60–70 characters wide. Light text on dark gets a little extra line height.

**Spacing and layout:** one spacing scale and a 12-column grid, with sections built asymmetrically rather than as centred heading + cards every time.

**CSS cleanup:** merge the 6 files into `tokens.css`, `base.css` and per-component styles. Delete the dead selectors and the `!important` stack.

## 3. Motion system (cinematic)

Libraries: **Lenis** (smooth scroll, about 3KB) and **GSAP + ScrollTrigger** (scroll effects), as you approved.

**The one motion idea: "the lens"**: photos come into focus as you reach them. Every effect below serves that idea, so the effects don't feel scattered.

| Effect | Where | Notes |
|--------|-------|-------|
| Smooth inertial scroll | Whole site | Lenis. Anchor links and the menu keep working. Native scroll on touch. |
| Hero parallax | Home hero | Photo moves at 0.6× scroll speed with a slow zoom (Ken Burns). Text moves at 1×. |
| Black-and-white to colour on scroll | All story and journal photos | Grayscale at first, blooms into colour as it reaches screen centre. Also triggered by hover and focus. |
| Image unmask | Section photos | Clip-path wipe plus a scale from 1.1 to 1 on enter, played once. |
| Floating flowers | 1–2 sprays per screen | Each layer moves at a different scroll speed for depth, plus a slow drift. Never covers text. Pauses when off screen. |
| Headline reveal | Hero, and one focal heading per page | Lines slide up from a mask. Other headings stay still. |
| Film strip | Stories (featured weddings) | Section pins in place while vertical scroll moves the row sideways. Plain swipe on mobile. |
| Curtain page transition | Between pages | Short gold-line wipe. |

**Guardrails (not optional):**
- Content is visible by default, so a failed script never hides the page.
- `prefers-reduced-motion`: no smooth scroll, parallax, floating or pinning. Only fades and colour changes remain.
- Easing `cubic-bezier(0.16,1,0.3,1)`. No bounce or elastic curves. Animate only `transform` and `opacity`.
- GSAP loads after the page is interactive, and the hero image keeps `fetchPriority="high"`.

## 4. Page-by-page

**Global**
- Nav: on desktop, the visible links only (remove the duplicate Menu). Nav starts transparent and becomes a solid bar after the hero. Mobile keeps the fullscreen menu, restyled to match the new type.
- Splash: plays once per session (`sessionStorage`), shortened to about 1.5s, then a curtain reveal. Escape/Skip stays.
- Footer: larger sign-off in Allura, with a big gold "Let's make something worth keeping" call to action.
- Add a favicon (from the logo).

**Home**
1. Hero: full-bleed photo with parallax and slow zoom. Serif headline, line reveal, one gold CTA and one text link. Flowers reduced to 2 parallax sprays clear of the text. Remove the top-right note and the cluttered bottom line, keeping just the scroll cue.
2. Philosophy: a single large serif statement with the words revealing as you scroll, as the one focal text moment.
3. "Just as it happened." band: becomes a thin gold rule with the line in Allura, not a full yellow slab.
4. Featured stories: asymmetric large/small photo pair with the black-and-white-to-colour effect and an unmask.
5. About preview: overlapping photo and text, with the photo moving slightly against the text.
6. Experience: three steps as a vertical timeline that fills a gold line as you scroll, in place of three identical cards.
7. Journal preview: a staggered 4-photo strip with the colour bloom.
8. FAQ: 3 questions, with a smooth accordion in place of the jumpy `<details>`.
9. Closing CTA, then the footer.

**Stories**: film strip of featured weddings at the top, then an editorial masonry grid with a lightbox (the existing lightbox is kept and restyled).

**About**: large director portrait with parallax, a short story in serif and pull quotes, then the testimonials as one slow crossfading quote in place of a grid.

**Experience**: the process as a pinned, step-by-step scroll (on mobile, a stacked timeline), then the full FAQ.

**Contact**: two columns, a cinematic photo on one side and the form on the other. Same fields, validation and WhatsApp flow as now. Only the styling changes (floating labels, a clear gold focus state).

## 5. Copy

Rewrite the headings so each section has its own voice instead of the "X. *Y.*" formula. Remove all eyebrow labels. Each section gets a draft that you review before it ships.

## 6. Build order

1. Tokens, fonts, CSS merge and cleanup (no visual change yet beyond the new type and colour)
2. Motion foundation: Lenis, GSAP, the reduced-motion and no-JS fallbacks
3. Home page
4. Stories, About, Experience, Contact
5. Mobile pass at 390, 768 and 1024px
6. QA: update `tests/site.spec.ts`, run Lighthouse (aim for ≥90 performance and 100 accessibility), test with reduced motion, keyboard and screen reader

**Tests that will need updating:** the `.brand-statement` / `.marquee-content` checks (the band changes), the `.menu-link` and `#menu-toggle` flow on desktop (the duplicate Menu goes; it stays on mobile), and `.photo-grid` / `.gallery-tile` (the grid becomes masonry). The inquiry/WhatsApp test should pass unchanged.

## 7. Not doing (unless you ask)
- Custom cursor (you said no)
- Video hero: a slot is left for when you have a showreel
- CMS or backend changes
