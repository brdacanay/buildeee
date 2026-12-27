# Buildeee landing page

Static one-page site for Buildeee, built with React, Vite, and TypeScript from the [Buildeee Canva design](https://www.canva.com/design/DAHea-Qihxc/BPq20pXhQlofL3wXyAsXBw/view).

On desktop the page follows the design's seven 1366 × 768 sections. Below 960 px it switches to a stacked mobile/tablet layout. A fixed header adds section navigation: links at the top right on desktop, and a Menu button that opens a full-screen section list on smaller screens.

The production build is plain static files. There is no backend or database, and the page loads no third-party scripts, fonts, or images at runtime.

## Development

Requires Node.js 20.19+ (or 22.12+) and npm.

```bash
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # type-check and build to dist/
npm run preview    # serve dist/ at http://localhost:4173
npm run typecheck  # TypeScript check only
```

## Page sections

| # | Section | Content |
|---|---|---|
| 1 | Hero (`#home`) | Headline, Get in touch button, construction-site photo. The logo sits in the fixed header at the design's top-left position. |
| 2 | About (`#about`) | About Buildeee and two body paragraphs |
| 3 | Mission & Vision (`#mission`) | Team meeting photo, Our Mission, Our Vision |
| 4 | Services (`#services`) | Intro paragraph and three service cards |
| 5 | Other Products (`#products`) | Solar Power System Solutions and CCTV Products & Services |
| 6 | Why Choose Us? (`#why-us`) | Copy, check-mark blocks photo, circular emblem, gradient panel |
| 7 | Connect with us! (`#contact`) | Facebook, email, phone, and website links with crane/building photo |

## Navigation and interactions

- **Section menu:** the fixed header overlays the hero, then becomes a white bar once you scroll past it. Desktop links (About, Mission, Services, Products, Why Us, Contact) have a gradient underline that follows the current section.
- **Mobile menu:** below 960 px the header shows a Menu button. It opens a full-screen dialog with Home, About, Mission & Vision, Services, Other Products, Why Choose Us, and Contact. Background scrolling is locked while open; Tab and Shift+Tab stay inside the dialog; Escape, the close button, or resizing to desktop closes it. Choosing a section closes the menu, scrolls there, and moves focus to that section.
- **Header offset:** anchor jumps use `scroll-padding-top` so sections land below the fixed header (68 px desktop, 60 px mobile).
- **Deep links:** opening `/#services` (or any section hash) scrolls to that section after mount, with the matching menu item active.
- **Get in touch:** scrolls to `#contact`.
- **Contact links:** `@Buildeee` on Facebook, `mailto:inquiry@buildeee.com`, `tel:+639923474372`, and `https://buildeee.com`. External links open in a new tab with `rel="noopener noreferrer"`.
- **Scroll reveal:** sections fade and rise in as they enter the viewport.
- **Back to top:** appears after the hero and returns focus to the hero section.
- **Reduced motion:** reveal animations, menu animations, hero intro animations, and smooth scrolling are disabled with `prefers-reduced-motion: reduce`.

## Project layout

```
buildeee-spa/
├─ .github/workflows/deploy.yml  GitHub Pages build and deploy workflow
├─ index.html                    Meta/OG tags, JSON-LD, hero and logo preloads
├─ public/
│  ├─ .nojekyll                  Tells GitHub Pages to serve files as-is
│  ├─ _headers                   Cache headers for Netlify / Cloudflare Pages
│  ├─ _redirects                 SPA fallback for Netlify / Cloudflare Pages
│  ├─ robots.txt
│  └─ images/                    Logo, emblem, icons, and section photos
├─ src/
│  ├─ main.tsx                   React entry
│  ├─ App.tsx                    Page composition
│  ├─ assets/fonts/              Lexend Deca regular + variable cuts (WOFF2)
│  ├─ components/                Header, sections, BackToTop
│  ├─ hooks/useScrollReveal.ts   IntersectionObserver reveal logic
│  ├─ lib/asset.ts               Resolves public/ files against Vite's base URL
│  ├─ lib/reveal.ts              Stagger-delay helper
│  └─ styles/app.css             All styles
├─ package.json
├─ tsconfig*.json
└─ vite.config.ts                Vite config with `base: './'`
```

## Styling notes

| Token | Value | Use |
|---|---|---|
| Brand teal | `#0097b1` | Gradient start |
| Brand lime | `#7ed957` | Gradient end |
| Gradient | `linear-gradient(90deg, #0097b1 0%, #7ed957 100%)` | Stripes, product and contact panels, CTA hover, back-to-top |
| Brand green | `#24a023` | Section headings on light backgrounds |
| Brand navy | `#001a60` | Body text on light sections; menu overlay background |
| Mist | `#f5f4f3` | Services background and product labels |
| Font | Lexend Deca | Self-hosted; regular for text, variable cut at 600 for the CTA and service labels |

**Desktop layout (960 px and up).** Each section is a `.panel` with `aspect-ratio: 1366 / 768` and `container-type: inline-size`. Inside a panel, `--u: calc(100cqw / 1366)` represents one design pixel, and sizes and positions are written as `calc(<design px> * var(--u))`. At 1366 px wide each panel is 1366 × 768 (5,376 px total); at 1440 px each panel is 1440 × 810; at 1920 px each is 1920 × 1080.

**Mobile and tablet (below 960 px).** Panels stop using absolute positioning and stack in reading order. Side stripes become 10 px top bars, and the contact panel sits above its photo. Service cards switch to three columns and product cards to two columns from 700 px. Content is limited to 640 px (720 px on tablets) with 24 px side padding.

**Hero text.** The headline uses 74 design px with a 78 px line height on desktop, and `clamp(1.8rem, 9.2vw, 2.95rem)` below 960 px. Readability over the photo comes from a left-side gradient scrim plus a three-layer text shadow; mobile uses its existing bottom scrim with the same shadow.

**Contact list.** All four contact values use one size at each breakpoint: 26 design px / 38 px line height on desktop and `clamp(1rem, 5.1vw, 1.35rem)` on mobile/tablet.

## Assets

The images, logo, emblem, and contact icons all come from the Canva design and live in `public/images/`. Fonts are imported from `src/assets/fonts/`, so Vite fingerprints and bundles them with the other assets. The contact panel's hover underlines and the header/menu backgrounds use CSS only.

Images in components are resolved through `asset()` in `src/lib/asset.ts`, which prefixes them with Vite's `BASE_URL` (`./`). This keeps the built site portable across a domain root, a GitHub Pages project sub-path, or any other folder.

- `hero-construction.jpg` is preloaded and loaded eagerly. Other images use `loading="lazy"` and `decoding="async"`.
- Content images have descriptive `alt` text; icons and decorative graphics use empty `alt` and `aria-hidden`.
- Images have intrinsic `width` and `height` values to prevent layout shift.
- To swap photos, replace the files in `public/images/` keeping the same names (or update the paths in the section components) and roughly the same aspect ratios: hero 16:9, mission 3:2, services 16:10, solar 16:9, other cards 3:2.

## Accessibility

- `header`, `nav`, `main`, and labelled `section` landmarks, with an `h1` → `h2` → `h3` heading order.
- Visible `:focus-visible` outlines in each context (navy on light backgrounds, white on photos and gradients, light lime in the dark menu).
- Skip-to-content link as the first Tab stop. Sections have `tabIndex={-1}` so menu navigation and Back to top can move focus to them.
- The mobile menu is a modal dialog (`role="dialog"`, `aria-modal="true"`) with `aria-expanded` and `aria-controls` on the trigger, a close button, focus trap, Escape handling, scroll lock, and inert background content.
- Active nav links use `aria-current="location"`.
- Contact links have descriptive `aria-label` values.
- Motion is reduced under `prefers-reduced-motion`.

The build uses Vite's relative base (`base: './'`) and all asset URLs are relative, so the same `dist/` works at a domain root (`https://buildeee.com/`), a GitHub Pages project site (`https://<user>.github.io/<repo>/`), or a subfolder on any static host. Navigation is hash-based, so no server-side route rewrites are required.

### GitHub Pages

A workflow is included at `.github/workflows/deploy.yml`.

1. Push the repository to GitHub with `main` as the default branch.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually from the Actions tab).

The workflow installs dependencies with `npm ci`, runs `npm run build` on Node 22, uploads `dist/` as the Pages artifact, and deploys it. `public/.nojekyll` is copied into `dist/` so GitHub Pages serves every file without Jekyll processing. The site is then available at `https://<user>.github.io/<repo>/`; section links and deep links such as `/#services` work from that sub-path.

To use a custom domain, add `public/CNAME` containing the domain (for example `buildeee.com`), configure the DNS records in GitHub, and update the canonical/social URLs listed below.

### Other hosts

- **Netlify / Cloudflare Pages:** build with `npm run build`, publish `dist/`. `_redirects` and `_headers` are copied into `dist/` by Vite.
- **Vercel:** import the repo; Vite is detected automatically. Add a rewrite of all paths to `/index.html` for SPA fallback.
- **S3 + CloudFront or any static host:** upload `dist/`. Files under `assets/` are content-hashed and can be cached long-term; serve `index.html` with revalidation.
- **Canonical and social URLs:** `index.html` uses `https://buildeee.com/` for canonical, Open Graph, Twitter, and JSON-LD URLs. Update these if the site is published at a `github.io` address or another domain.

There is no contact form; the CTA scrolls to the contact section. The page is English only, matching the design. `dist/` is build output, so re-run `npm run build` after changes.

## Checks

- `npm run typecheck` and `npm run build` pass.
- Served `dist/` both at the domain root and from a simulated GitHub Pages project path (`/buildeee-spa/`): scripts, styles, fonts, images, favicon, the mobile menu emblem, navigation, and deep links all loaded from the sub-path with no requests outside it and no failures.
- Checked in Chrome at 320, 360, 390, 768, 844 × 390, 1024, 1366, 1440, and 1920 px wide: no horizontal overflow, missing images, or console errors.
- At 1366 × 768 each panel measures 768 px; desktop panels were compared against the Canva reference for copy, spacing, colors, line breaks, and image crops.
- Navigation: desktop links land 68 px below the top with the active state set; the logo returns to the hero; the mobile menu locks scroll, traps focus, closes on Escape, restores focus to Menu, and lands on the chosen section with focus moved there. Deep links such as `/#services` work.
- Interactions: CTA reaches `#contact`; Back to top returns to 0 and restores focus; reveal elements are all visible after scrolling; the first Tab stop is the skip link.
