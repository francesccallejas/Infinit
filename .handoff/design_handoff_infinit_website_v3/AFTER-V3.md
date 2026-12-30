# After the v3 handoff — what the live site has that the handoff doesn't describe

The v3 handoff (README.md, CHANGELOG.md) was implemented in full in October 2026: every point of "Known issues & QA
checklist" and of "SEO & GEO" is done on www.weareinfinit.com (one `id="contact"`, real EN/CA/ES routes with hreflang,
reduced motion, accessibility, self-hosted videos and logos, `site.webmanifest`, `/work/`, the articles with their
JSON-LD, `contactPoint`, `og:locale:alternate`…). Not checkable from code: the test on real iOS Safari and Android Chrome.

The site then went further. A design project that starts from the v3 prototypes should know this. Source of truth:
the repo (`.site/`, `assets/site/`) and its `CLAUDE.md`.

## Pages and content
- **Induktor case** (`/work/induktor/`, Oct 2026): a sim racing brand delivered in 10 days, the studio's record (the
  "Record · 10 days" chip appears only on Induktor). It uses the client's brand: the K assembling with its air gap on
  scroll, a pinned motor sequence, a glass window that follows the cursor, the palette at its real proportion, a gobo
  K shadow, the website in four chapters, square corners and 1px hairlines inside the client material. Platform logos
  (PlayStation, Xbox, Windows, Mac) small and grey in the hero.
- **Next-case chain:** Bunnker → Relats → Induktor → Bunnker (template cases are added after Induktor).
- **Journal → Guides** (Guies / Guías), URLs `/<lang>/guides/<slug>/`; old `/journal/` URLs 301. Nine articles in
  three languages.
- **Prices** on the sector pages: the higher table, launch with video from 7 k€.
- **404:** one quiet light page for every language ("Infinite. Except this page.").
- **Relats** credit: led by Cesc Callejas as CDMO of Relats, with Firma.

## Behaviour
- **Preloader** (letters rise, counter 000→100, the curtain lifts) on the Home **and** on the Induktor case, with the
  INDUKTOR logotype. Pages with a preloader start with a dark first-paint cover (`pre-on`), so nothing flashes before it;
  4 s safety.
- **Copy the email:** the letters lift away and "Copied ✓" rises over a Sand line; no pop-up.
- **Cookie card:** same width and liquid glass as the navigation pill; Accept in Sand.
- **Favicon:** bold © in ink on a Sand tile, with cache-busting.

## SEO / GEO / analytics
- FAQPage JSON-LD built from exactly the visible questions; sector pages link to their case and back.
- Umami Cloud (cookieless) on every page with contact events (`lets-talk`, `email-click`, `phone-click`, `email-copy`),
  plus Cloudflare Web Analytics; Crawler Hints (IndexNow) on; pages.dev is noindex and redirects to www.

## New in Dec 2026: case template and checks
- **Template cases**: a new case is one data file, `.site/cases/<slug>.mjs` (copy in EN/CA/ES, images, a list of
  blocks), and `node .site/build.mjs` does the rest (route, home card, Work row, llms.txt, sitemap, JSON-LD, next case,
  the proof block on its sector page). Blocks: about · pillars · videos · steps · full · carousel · masonry · grid ·
  image · system · text. Reference: `.site/cases/_example.mjs`. Start one with `node .site/newcase.mjs <slug> "<Name>" <sector>`.
- **Checks**: `node .site/qa.mjs` (links, files, alt, one h1, one contact, canonical, hreflang, JSON-LD, languages,
  sitemap; `--example`, `--shots`, `--html`).
- **Case v2 prototypes** (from the design project, not built yet): `prototype/pages/case-relats-film.html` (A, a film
  that zooms from shot to shot) and `case-relats-build.html` (B, the brand builds itself), with `case2.css` / `case2.js`.
  Candidates for two more blocks of the template.
