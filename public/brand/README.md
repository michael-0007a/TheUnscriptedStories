# Brand artwork

- `logo.svg`: original recreation of The Unscripted Stories mark. The circle, handwriting, THE and STORIES are vector paths; no embedded images or font dependencies.
- `announcement.png` and `floral-reference.png`: supplied references only, not rendered by the site.
- `botanical-spray.svg`, `botanical-border.svg`, `botanical-bloom.svg`: original detailed botanical vectors with engraved petals, stippling, leaf veins and stamens.

Regenerate botanicals with `node build-botanicals.cjs`, then run `node build-brand-motion.cjs` to regenerate the standalone logo and shared inline artwork in `content/logo-art.json` and `content/growing-vine.json`. Edit the lettering paths in `build-brand-motion.cjs` to adjust the custom mark.

`BrandLogo` shares the same artwork across the site. `BrandIntro` draws its signature on every full page load. Client-side page navigation does not replay the splash. After the splash fades, `GrowingVine` draws stems and opens leaves and flowers in sequence. Timing is in `app/motion.css` and `components/BrandIntro.tsx`. Skip intro / Escape dismiss immediately. Reduced-motion preferences bypass the intro and growth animation. Without JavaScript, the site and completed vines remain visible.

This is a custom vector recreation from the supplied reference, not the original brand master. Body typography remains Poppins with Allura accents.

