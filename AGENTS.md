# AGENTS.md

## What this is
A static, single-page personal portfolio for Sakthi Priya (B.Tech IT student). The owner requires that it stay **plain HTML/CSS/vanilla JS** so it can be hosted on Amazon S3 static website hosting. Do not add a framework, bundler, backend, database, auth or server-side rendering.

## Files
- `index.html`: all content and markup. Icons are an inline SVG `<symbol>` sprite at the top of `<body>` (`<use href="#i-…">`). Project thumbnails and the hero illustration are inline SVG.
- `style.css`: the design system is in the `:root` variables (black `#000` background, gold `#f5c56b` accent, Schibsted Grotesk headings and Figtree body text). Sections follow the page order, and responsive rules are grouped at the end.
- `script.js`: a single IIFE with no dependencies. It handles the nav scrolled state, the mobile menu, active-link tracking, IntersectionObserver reveals, the project "Learn More" toggles, copy-email, the resume `<dialog>` and the gold-dust canvas.
- `assets/`: the resume PDF, Devicon skill SVGs and the favicon.

## Conventions and decisions
- **Visual direction:** the owner supplied a reference design (black background, gold buttons and headings, gold light sweeps, sparkles). Keep to it. Each project card has its own `--accent` colour, which is used only inside that card.
- **Scroll reveal:** add `data-reveal` and an optional `style="--d:.1s"` for stagger. Reveals use a CSS *animation* on the individual `translate` property, so hover effects that use `transform` and `transition` don't conflict. Elements start hidden only when `html.js` is present, so the content still shows without JS.
- **Resume button:** this is a real link to the PDF (it works without JS). JS intercepts it to open the dialog. On small or touch screens the dialog shows Open and Download buttons instead of an iframe, because mobile browsers rarely render PDFs inside iframes.
- **Links:** keep them as hard-coded `href`s, marked with `EDIT:` comments, so they work with no JS.
- **Images:** do not use the Netlify Image CDN (`/.netlify/images`). The site must also run on S3.
- **Motion:** respect `prefers-reduced-motion`, which CSS and JS both handle.
- **Back-to-top button:** it sits at `bottom: 88px` so it doesn't overlap the Netlify badge.

## Project 4
"SkillPath AI" is presented as an in-progress project with planned features. Its button links to the GitHub profile because no repository exists yet. When a repo exists, update the link and status badge.
