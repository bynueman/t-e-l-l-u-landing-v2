# TELLU Design System & Anti-Slop Standard

## Brand Identity
TELLU is a digital business ecosystem based in Yogyakarta, Indonesia, spanning three divisions:
- **Technology**: Website development, website revamp, domain & hosting, and website maintenance.
- **Creative**: Creative agency, visual communication, content production, and social media management.
- **Business**: SaaS and digital software solutions for business operations.

Preserve the complete multicolor official TELLU emblem (`/brand/tellu-logo.png`). Never redraw, crop, fragment, or approximate its geometry.

## Color Tokens
- **Canvas**: `#fcfbf8` (`--background`), `#f9f7f3` (`--background-subtle`), `#ffffff` (`--surface`), `#fffdf9` (`--surface-warm`)
- **Ink & Neutrals**: `#20211f` (`--foreground`), `#666961` (`--muted`), `#e6e4dc` (`--line`)
- **Dark Footer / Estimator Summary**: `#1b1d19` / `#1c1d1b` with `#f5f4ea` / `#afb3a5` high-contrast text
- **Division Brand Accents**:
  - Technology: `#ffae22` → `#f07800` (with `#b84300` / `#a44a00` for WCAG AA text & badges)
  - Creative: `#e1e900` → `#72dd00` (with `#4c630e` for WCAG AA text & badges)
  - Business: `#30b9fa` → `#5816d9` (with `#5540ba` for WCAG AA text & badges)

Maintain the light, warm-white editorial aesthetic. Do not introduce dark-agency themes, neon glows, or decorative gradients unrelated to the three division identities.

## Typography Hierarchy
- **Display**: `Arial, Helvetica, sans-serif` (`.display`, tight tracking `-0.07em` to `-0.03em`)
- **Body**: `"Segoe UI", Arial, Helvetica, sans-serif`
- **Minimum Sizes**: Keep all functional UI text (labels, meta, captions, buttons) at or above `11px` (`0.6875rem`), body prose at `15px–17px` (`~66ch` max measure on articles), and use `text-wrap: balance` on headings and `text-wrap: pretty` on body copy.

## Layout & Component Rules
- Let primary headings communicate section purpose directly; avoid redundant uppercase eyebrow kickers above headings and arbitrary `01 / 02` numbering.
- Vary composition across sections (editorial split, sticky visual storytelling, asymmetric bento, unboxed hairline grids) rather than repeating centered headlines above 3-card rows.
- Avoid nested card frames, side-tab `border-left` accent stripes on rounded boxes, pulsing decorative status dots (`animate-pulse`), and continuous auto-scrolling marquees.
- Use the shared public SVG icons for functional controls and supporting graphics.
- Keep one-time project fees and recurring monthly costs separated in pricing and estimator summaries.
- Ensure every page contains unique DOM `id` values (footer `#contact`, section CTA `#tech-contact`).

## Public Icons

- Use Phosphor via `src/components/ui/public-icon.tsx`. The wrapper imports individual icons from the package’s context-free SSR entry points, inherits `currentColor`, and hides decorative glyphs from assistive technology. Use Regular for UI and Duotone for the three Services Showcase glyphs.
- Use 16px for supporting icons, 18–20px for navigation, 20–24px for standard UI, and 28–32px for feature icons. Use 40–56px when a dedicated large service visual warrants it. Compact browser chrome can use 14px. Give icon-only controls a 44px minimum target, an accessible name, and a visible keyboard focus state.
- Use a browser window for Technology, a pen nib for Creative, and connected blocks for Business. Pair the glyphs with the existing Technology orange, Creative lime, and Business blue-violet treatments. On the scroll-driven showcase, use the active panel’s contrast-aware ink.
- Use straight arrows for navigation, carets for expanding menus, and the upper-right arrow for outbound links and the editorial circular service CTA. Keep the circular control equally wide and tall. Limit hover movement and suppress it with reduced-motion preferences.
- Use the official, locally bundled Meta glyphs under `public/brand/social/`. The footer uses white 22px glyphs within 44px links, with accessible labels and keyboard focus. Use the official white or black WhatsApp variant according to the button background. Keep descriptive text on consultation CTAs. Use only destinations from `src/config/site.ts` and leave the glyph geometry and official colors intact.
- The TELLU lockups, Interactive Ecosystem Showcase emblem and logo segments, portfolio imagery, and technology stack logos use their own artwork. Admin continues to use `src/components/ui/icon.tsx`.

Brand sources and usage terms are in the [Instagram Brand Resource Center](https://www.meta.com/brand/resources/instagram/instagram-brand/) and the [WhatsApp Brand Resource Center](https://www.meta.com/brand/resources/whatsapp/whatsapp-brand/).

## Motion & Signature Interactions
- Preserve native scrolling without scroll-jacking.
- Respect `prefers-reduced-motion: reduce` and provide accessible pause controls on autoplay slideshows (`FeaturedWork`, `TechnologyHero`, `PortfolioExplorer`) and decorative ambient motion (`HomeMotion`).
- **Approved Signature Interactions**:
  1. `TelluBrandPreloader` (fast, session-once `T → E → L → L → U → Logo` reveal)
  2. `HeroPixelGrid` (neutral idle grid with subtle cursor-reactive vortex)
  3. `TelluFloatingAccent` (monochrome idle complete logo, multicolor reveal on cursor proximity)
  4. Stationary Safari-frame portfolio slideshows with synchronized domain bars
  5. `TelluMagneticWordmark` (interactive footer wordmark with local cursor color reveal)

## Copywriting Voice & Authenticity
- Primary site copy is natural, confident, approachable Indonesian (`"kamu"` in product/service UI, consistent editorial voice in Blog).
- Keep approved terminology consistent: `Technology`, `Creative`, `Business`, `Portfolio`, `Blog`, `Demo Website`.
- Never fabricate client counts, testimonials, awards, SEO/Lighthouse guarantees, unverified SaaS features, or office street addresses.
- Verified contact channels (`src/config/site.ts`): `+62 815-8819-099`, `business@tellu.co.id`, `@tellu.co`, `Yogyakarta, Indonesia`.
