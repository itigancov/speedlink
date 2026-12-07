# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Keyboard-first power users**: developers, designers and others who keep many tabs open and want to reach a site without the mouse.
- **Everyday office users**: not technical, but return to the same handful of sites all day (mail, calendar, CRM, dashboards). They need it to be obvious and forgiving.
- **SpeedLink 1.6 users** (<10k installs): already have a keymap. The update must carry it over silently, with no re-consent and nothing to set up again.

Job: open a site I use often, or get back to its tab, with one chord on any page.

## Product Purpose

SpeedLink is a Chrome extension (MV3) that puts sites on keys. Hold ⌥ (Option on macOS, Alt elsewhere) and press a letter or digit: SpeedLink opens that key's site, or switches to the tab where it is already open. Success: the user stops hunting through tabs and bookmarks for their regular sites, and keys become muscle memory.

Surfaces: the in-page HUD (Peek, pinned overlay, page toasts), the toolbar Popup (assign this page), the Options page (keymap as a keyboard), the Welcome page, and the landing page (`site/`, GitHub Pages) plus privacy page.

## Positioning

- **One key = one site.** ⌥ + key is a fixed, memorable chord, recalled by motor memory, not searched for.
- **Smart switch.** Jumps to a tab already showing the site instead of opening a duplicate; opens one only when none does.
- **Private by design.** No network requests, no analytics, no data collected; keymap lives in Chrome sync storage. Source is public on GitHub. This is about the extension: the website counts visits with Cloudflare Web Analytics.
- **Light.** One function done well, not a whole-browser keyboard takeover like Vimium.

## Operating Context

- Used on arbitrary web pages: the HUD lives in a Shadow DOM over any host page and must not fight the page's focus or styles.
- Trigger is ⌥ / Alt; all labels come from the platform-labels helper so macOS and Windows/Linux/ChromeOS read correctly.
- ⌥+key is ignored in editable fields and in IME composition; Chrome-restricted pages (chrome://, Web Store) cannot run it.
- Discovered via the Chrome Web Store listing (`store/listing.md`) and the landing page, whose hero is a click-only try-it demo of Smart switch.

## Capabilities and Constraints

- Requirements: `docs/product-spec.md` (canonical). Terms: `GLOSSARY.md` (wins over every doc). Decisions: `docs/adr/`.
- 35 assignable keys (A–Z, 0–9, `S` reserved for the overlay). Open modes: Smart switch (default), New tab, This tab, Background tab. Tab match: exact / page / site.
- Each shortcut is drawn as a Monogram tile coloured by a hash of its site (8 hues, pinned by tests); no favicons anywhere.
- Permissions are fixed (`storage`, `tabs`, `scripting`, `<all_urls>`); any new install warning over v1 is a release blocker.
- Chrome only, English only (every string in `src/locales/en.yml`). Edge/Brave/Arc may work but are untested.
- Landing page: one static HTML file, inline styles and script, local Inter, nothing loaded from another site but Cloudflare Web Analytics, light and dark.
- Out of scope (cut): Profiles, Import & export, excluded sites, settings page, new-tab override, side panel, other browsers. Profiles and Import & export are future candidates.

## Brand Commitments

- The repo has no license: say "Source on GitHub", never "open source".
- Name: **SpeedLink**. Tagline: "Put your sites on keys."
- Voice: plain, short, second person, concrete ("Hold ⌥ (Alt) and press a key…"). Wording follows the glossary.
- Logo mark: the `Brand` lightning-bolt mark; extension icons are drawn from it by `pnpm listing`.
- Font: self-hosted Inter ("SpeedLink Inter"), never Google Fonts.

## Evidence on Hand

- Real captures from the build: `site/media/frame-peek.png`, `frame-popup.png`, `frame-keymap.png`, `social-card.png`; Store images in `store/`; demo GIF `docs/media/demo.gif`. All redrawn by `pnpm listing`.
- Demo keymap: `listing/demo.ts` (GitHub, Figma, Gmail, Calendar).
- Store item: https://chromewebstore.google.com/detail/kddkenmaadibebdpekhfibihfpealhbe. Source and support: GitHub (`itigancov/speedlink`), Issues only, no email.
- Absent, never fabricate: ratings, user counts, testimonials, press, benchmarks. The landing page deliberately has no rating or user-count line.

## Product Principles

1. **The chord is the product.** Every surface teaches or serves ⌥ + key; nothing competes with it.
2. **Never get in the way.** On someone else's page, be invisible until called, never break typing or native shortcuts.
3. **Trust is a feature.** No data, no network, no new permissions; say so plainly and keep it true.
4. **Respect existing users.** Updates carry keymaps over with nothing to redo.
5. **Show the real thing.** Media are captures of the real build, not mockups or claims.

## Accessibility & Inclusion

- Platform-correct modifier labels (⌥ vs Alt) everywhere.
- Tile colours keep white text at ≥4.5:1 (tested). Keycap accessible names are identical at every size; decorative tile, name line and dot are hidden from assistive tech.
- Landing page honours `prefers-reduced-motion` and `prefers-color-scheme`.
