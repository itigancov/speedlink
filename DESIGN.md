---
name: SpeedLink
description: Put your sites on keys. Hold ⌥ (Alt) and press a key to open a site or jump to its tab.
colors:
  primary: "#0066ff"
  primary-foreground: "#ffffff"
  edge-primary: "#0047b3"
  accent: "#e5eeff"
  accent-foreground: "#0050cc"
  link: "#0050cc"
  link-hover: "#003a99"
  background: "#f3f4f7"
  foreground: "#1a1c1e"
  foreground-subtle: "#3e4250"
  card: "#ffffff"
  muted: "#f7f8fa"
  muted-foreground: "#5b6070"
  secondary: "#e6e8ed"
  border: "#e1e3e9"
  border-subtle: "#edeef2"
  border-strong: "#c9cdd8"
  input: "#d5d8e0"
  success: "#1f9d55"
  success-foreground: "#17763f"
  success-tile: "#f2faf5"
  success-border: "#bfe3cc"
  warning: "#fff4e8"
  warning-border: "#f2c998"
  warning-foreground: "#7a4100"
  warning-button: "#e0b47f"
  warning-drag: "#d98a2b"
  highlight: "#f1ecf6"
  highlight-foreground: "#6a5480"
  highlight-border: "#d8cbe4"
  destructive: "#a2271f"
  inverse: "#1a1c1e"
  inverse-foreground: "#ffffff"
  inverse-link: "#8fb6ff"
  tile-red: "#b3261e"
  tile-amber: "#a2540a"
  tile-blue: "#1a56db"
  tile-teal: "#0e6e8c"
  tile-slate: "#3e4250"
  tile-purple: "#7a3eb1"
  tile-indigo: "#4b55c4"
  tile-green: "#0b7a53"
typography:
  display:
    fontFamily: "SpeedLink Inter, system-ui, sans-serif"
    fontSize: "60px"
    fontWeight: 700
    lineHeight: "64px"
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "SpeedLink Inter, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: "42px"
    letterSpacing: "-0.03em"
  title:
    fontFamily: "SpeedLink Inter, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: "24px"
  body:
    fontFamily: "SpeedLink Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  body-ui:
    fontFamily: "SpeedLink Inter, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
  label:
    fontFamily: "SpeedLink Inter, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: "16px"
  key-label:
    fontFamily: "SpeedLink Inter, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: "18px"
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
  key: "12px"
  xl: "14px"
  2xl: "20px"
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  6: "24px"
  8: "32px"
  10: "40px"
  16: "64px"
  24: "96px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "8px 16px"
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "8px 16px"
  button-inverse:
    backgroundColor: "{colors.inverse}"
    textColor: "{colors.inverse-foreground}"
    rounded: "{rounded.md}"
    height: "36px"
  button-warning-outline:
    backgroundColor: "{colors.warning}"
    textColor: "{colors.warning-foreground}"
    rounded: "{rounded.md}"
  button-cta-landing:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.key}"
    height: "52px"
    padding: "0 28px"
  keycap-free:
    backgroundColor: "{colors.card}"
    textColor: "{colors.muted-foreground}"
    rounded: "{rounded.key}"
    size: "76px x 64px"
  keycap-assigned:
    textColor: "{colors.foreground}"
    rounded: "{rounded.key}"
    size: "76px x 64px"
  keycap-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.key}"
  keycap-drop-target:
    backgroundColor: "{colors.warning}"
    textColor: "{colors.warning-foreground}"
    rounded: "{rounded.key}"
  keycap-reserved:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.muted-foreground}"
    rounded: "{rounded.key}"
  monogram:
    textColor: "{colors.inverse-foreground}"
    rounded: "{rounded.sm}"
    size: "20px"
  kbd:
    backgroundColor: "{colors.card}"
    textColor: "{colors.muted-foreground}"
    rounded: "{rounded.sm}"
    height: "20px"
  input:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    height: "40px"
    padding: "0 12px"
  page-toast:
    backgroundColor: "{colors.inverse}"
    textColor: "{colors.inverse-foreground}"
    rounded: "{rounded.xl}"
    padding: "10px 12px"
  overlay-panel:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.2xl}"
    padding: "24px"
  card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.2xl}"
    padding: "16px"
---

# Design System: SpeedLink

## Overview

**Creative North Star: "The Keycap"**

Everything in SpeedLink is drawn from one physical object: a key on a keyboard. A keycap is a white or lightly tinted rounded square with a solid edge underneath it, a label in the top-left corner, and, when it holds a site, a small coloured monogram tile like a sticker on the key. The Options page lays these out as a real staggered keyboard; the overlay, the popup picker, the toasts, the landing page and the Store images all reuse the same keycap. When the user learns the shape on one surface, they recognise it on all of them.

The character is tactile, calm and precise. Calm: a cool near-white canvas, quiet grey-blue neutrals, and one saturated blue that marks the key that matters right now. Tactile: keys and the landing CTA carry a 2–3px bottom edge in a darker shade, so they read as pressable objects rather than flat rectangles. Precise: every size snaps to a token, every surface shares one `tokens.css`, and the type is a single family, Inter, at a small, tight scale. Colour beyond blue is functional: eight site hues on monogram tiles, green for "open now", amber for drag/drop and warnings, violet for highlights.

Density follows the surface. Extension UI (Options, Popup, HUD) is compact, at 13px body. The landing page is spacious, at 16px body with 96px section rhythm. The HUD lives on other people's pages and must look self-contained: its own card, scrim and shadow, never borrowing the host page's styles.

**Key Characteristics:**
- Keycaps with a solid bottom edge are the signature shape, at five sizes from 76×64 to 28×26.
- One blue (`primary`) carries selection, the primary action, focus and the brand mark; it never decorates.
- Sites are monogram tiles: one white letter on a hue hashed from the site. No favicons anywhere.
- Light canvas, white cards, hairline borders; shadows only where something floats over the page.
- Inter only, self-hosted, tight negative tracking on headlines.

## Colors

A cool neutral canvas with one decisive blue, and a fixed set of functional hues that never stray into decoration.

### Primary
- **Keystroke Blue** (`primary`): the selected or pressed key, the primary button, the brand mark's tile, the focus ring. Paired with **Key Edge Blue** (`edge-primary`) as the solid edge under any blue key or blue CTA.
- **Pale Key Tint** (`accent` / `accent-foreground`): ghost and outline hover fills, the demo's "Opened in a new tab" chip, text selection on the landing page.
- **Link Blue** (`link`, hover `link-hover`): inline text links. Deeper than primary so body-size links pass contrast.

### Secondary
- **Open-Now Green** (`success` family): the open dot on a key whose site is in a tab right now, the "switched" toast chip, the overlay's open tile. Green only ever means "open".
- **Drag Amber** (`warning` family): a key being dragged over (`warning-drag` dashed border on `warning` fill), the ⌥S-not-bound hint, conflict alerts and their outline buttons.

### Tertiary
- **Quiet Violet** (`highlight` family): highlight badges and the occasional "new" emphasis; used sparingly.

### Neutral
- **Desk Grey** (`background`): the page canvas behind cards and the keyboard.
- **Key White** (`card`, `popover`): keycaps, cards, dialogs, the overlay panel.
- **Graphite** (`foreground`): primary text. **Slate Ink** (`foreground-subtle`): a key's name line and secondary labels on light fills. **Muted Ink** (`muted-foreground`): captions, notes, free-key labels.
- **Hairline** (`border`, `border-subtle`, `border-strong`, `input`): card and section rules, keycap outlines and edges (`input` is the edge under a free key).
- **Inverse** (`inverse` / `inverse-foreground` / `inverse-link`): the dark page toast pill and inverse buttons.
- **Destructive Brick** (`destructive`): remove and clear actions, usually as outline or ghost, rarely filled.

### Site Tiles
Eight hues (`tile-red`, `tile-amber`, `tile-blue`, `tile-teal`, `tile-slate`, `tile-purple`, `tile-indigo`, `tile-green`) colour monogram tiles. A site's hue comes from an FNV-1a hash of its host, mod 8, in that order; the same site has the same colour on every surface and in every theme. White on each is at least 4.5:1, enforced by a test.

### Named Rules
**The Blue Means Act Rule.** Primary blue marks only the selected or pressed key, the primary action, the brand mark and focus. It never fills decoration, backgrounds or illustrations; tints (`primary/4`–`/20`) carry the quieter assigned and hover states.

**The Pinned Palette Rule.** Tile hues and their hash order are pinned by tests. Changing either reshuffles every user's colours and needs an ADR.

**The Green Means Open Rule.** Success green is reserved for "this site is open in a tab". It is never a generic "positive" colour.

## Typography

**Display Font:** Inter, self-hosted as "SpeedLink Inter" (with system-ui, sans-serif)
**Body Font:** the same
**Label/Mono Font:** none; key labels are Inter semibold

**Character:** One neutral grotesque at many weights. Headlines are bold and tightly tracked (−0.03 to −0.035em) to feel engineered; UI text is small and semibold where it labels a key.

### Hierarchy
- **Display** (700, 60px / 64px, −0.035em; 40px / 44px on phones): the landing hero headline only.
- **Headline** (700, 36px / 42px, −0.03em; 28px / 34px on phones): landing section headings; the full-width Peek section goes to 44/50 at −0.035em.
- **Title** (700, 17–18px / 22–24px): card and step titles, the brand name.
- **Body** (400, 16px / 1.6 on the landing page; 17px / 27px for feature copy; 19px / 29px for the hero sub): reading text, wrapped with `text-wrap: pretty`.
- **Body UI** (400, 13px / 18px, `text-ui`): the default text size inside the extension.
- **Key Label** (600, 13px; 700 at 20px for xl keys): the letter on a keycap.
- **Label** (500, 11px / 16px, `text-2xs`; 10px / 14px `text-3xs` for monograms on compact keys): key name lines, toast chips, legend text.

### Landing page sizes
Beyond the scale above, the landing page uses 14px (notes, small CTA), 15px (nav, FAQ and trust text), 17px (feature copy, card and FAQ titles), 19px (hero sub) and 20px (keycap labels, demo title); the demo's tab strip drops to 12px on phones.

### Named Rules
**The One Family Rule.** Inter is the only typeface, always self-hosted (never Google Fonts, never loaded from another origin). Hierarchy comes from size, weight and tracking.

**The Token Size Rule.** Extension text uses only the Tailwind scale plus `3xs` 10, `2xs` 11, `ui` 13, `md` 15. Arbitrary sizes are off-limits.

## Layout

Extension pages use the stock Tailwind 4px spacing scale. The Options keymap is a literal keyboard: `KeyboardGrid` with no modifier row, row stagger 0/28/46/74px at lg, 0/20/34/54 compact, 0/10/16/26 sm, in keyboard order `1–0`, `Q–P`, `A–L`, `Z–M`. Step cards sit in a container-query grid (one column, three from `@2xl`). The HUD overlay is a centred panel, max `4xl` wide and ¾ of the viewport high, 160px from the top, with a 4-column tile grid.

The landing page uses a 1200px container with 40px gutters (16px on phones), flex-wrap rows rather than a fixed grid, and a generous 96px vertical rhythm between sections (64px on phones). Sequence, in story order: hero with the try-it demo (the press); Assign as an alternating row (the setup, where "How it works" lands); Peek at full width (heading and copy side by side, the frame under); Keymap at full width, on the keyboard alone; trust panel; FAQ ("Before you install", which also lists the open modes); closing CTA. The chord is always written "⌥ (Alt)", never a bare ⌥. No eyebrow labels over headings. One breakpoint at 640px handles phones.

**The Real-Size Rule.** A clean frame (1280×800, 1×) is never shown shrunk until its UI is unreadable. The landing page shows a crop of the frame (`.media.crop` with `--x --y --w --h` in frame pixels) at most at its native width, with tighter crops on phones.

### Landing page dark palette
The landing and privacy pages follow `prefers-color-scheme`. Dark values: background `#14161a`, foreground `#eceef2`, card `#1c1f24`, muted `#181b20`, muted-foreground `#a3a9b8`, foreground-subtle `#c3c8d4`, border `#2c3037`, key border `#3a3f48`, primary `#4d94ff` (edge `#2a6fd6`, foreground `#0a1324`), accent `#1d2a44` / `#8fb6ff`, link `#8fb6ff`, success `#3fb974`. Tile hues stay the same in both themes; in dark, tiles get a 1px `rgba(255,255,255,0.14)` ring so the slate tile keeps its edge. The brand mark keeps light-theme `#0066ff`.

## Elevation & Depth

Mostly flat, with tonal layering: Desk Grey canvas, white cards with a hairline border. Depth has two jobs only. First, the **key edge**, a solid offset shadow with no blur (`0 2px 0` in the extension, `0 3px 0` on the landing page), whose colour follows the key's state; it makes keys and the landing CTA read as pressable. Second, **floating layers** over a page: the HUD overlay and page toast use a large soft shadow (`shadow-lg`) above a 40% graphite scrim, and the landing page's framed media use a long, low ambient shadow.

### Shadow Vocabulary
- **Key edge** (`box-shadow: 0 2px 0 var(--border)`; colour from `shadow-input`, `shadow-primary/20`, `shadow-edge-primary`): every keycap at rest.
- **Selection ring** (`ring-4 ring-primary/18`; landing `0 0 0 6px rgba(0,102,255,0.16)`): around the selected or just-pressed key.
- **Floating layer** (`shadow-lg`): the overlay panel and the page toast.
- **Media frame** (`0 1px 2px rgba(26,28,30,0.06), 0 32px 64px -24px rgba(26,28,30,0.28)`): landing page screenshots and the try-it demo.

### Named Rules
**The Solid Edge Rule.** A key's depth is a hard, unblurred bottom edge, never a soft drop shadow. Soft shadows belong only to things floating over another page.

## Shapes

Soft rounded rectangles throughout, scaled to the object: `sm` 6px for monograms, Kbd and small chips; `md` 8px for buttons and inputs; `lg` 10px for monograms at 32–40px, inputs and the brand mark; `key` 12px for keycaps; `xl` 14px for toasts and media insets; `2xl` 20px for cards, the overlay panel and media frames. The landing page adds 22px (media and demo frames, 8px padding around a 14px inset; 14px around a 10px inset on phones), 28px (the closing band) and 2px on the 8px tiles in the demo keycaps' name lines. Nested radii step down (a 20px frame with 8px padding holds a 14px image). Borders are 1px hairlines; 2px dashed borders mark targets (the "Start here" key, a drop target). Circles appear only as the open dot.

## Components

### Keycap (signature)
The core object. A `button` with a 12px radius, 1px border and a solid bottom edge, at five sizes: lg 76×64 (label top-left, 20px monogram top-right, an 11px name line at the bottom), compact 56×52, xl 44, md 40, sm 28×26 (label only).
- **Free:** white, Muted Ink label, `input`-coloured edge; hover lifts the border to `primary/40`.
- **Assigned:** `primary/7` tint, `primary/20` border and edge, Graphite label, the site's monogram.
- **Selected / Picked:** solid Keystroke Blue, white label, Key Edge Blue edge, plus a 4px `primary/18` ring when selected; the monogram gets a 1px white ring.
- **Drop target:** 2px dashed Drag Amber on warning fill, a ↔ glyph.
- **Reserved (S):** secondary grey, no edge, a lock icon; disabled.
- **Start:** 2px dashed primary on `primary/4`, Link Blue label.
- **Open:** a green dot, 10px with a white ring on the outer top-right corner (lg, compact), or 6px inside (smaller sizes).
- **Focus:** 2px `ring` outline, 2px offset. Accessible names are the same at every size; the tile, name line and dot are hidden from assistive tech.

### Monogram
A square tile with one bold white letter (first letter of the name, else of the site) on the site's hue. Six sizes: 16, 20, 24, 32, 36, 40px; `sm` radius up to 24px, `lg` above. Decorative only: whatever draws it names the shortcut.

### Buttons
- **Shape:** gently rounded (8px), 36px default height (xs 24, sm 32, lg 40, xl 46 with the key radius).
- **Primary:** Keystroke Blue fill, white 14px/500 label; hover `primary/90`.
- **Outline / Ghost / Secondary:** hover fills with Pale Key Tint.
- **Inverse, Warning-outline, Destructive-outline, Destructive-ghost:** for toasts, conflict alerts, and Remove/Clear.
- **Focus:** 3px `ring/50` ring. Disabled: 50% opacity.
- **Landing CTA:** 52px tall, 12px radius, 16px/600, with the 2px Key Edge Blue edge; presses to `scale(0.97)` with `cubic-bezier(0.23, 1, 0.32, 1)`. Hovering or focusing the closing CTA presses the ⌥ (Alt) + G keycaps beside it: both sink onto their edges (none under reduced motion). Where extensions can't be installed (`(pointer: coarse), (max-width: 640px)`), the same button copies the Store link instead ("Copy link for your computer", full width on phones) and Add to Chrome steps back to a text link.

- **Demo keycaps (landing):** the try-it keys (G, N, M, C: none of them one of Chrome's own Alt shortcuts) lift 1px with a `primary/40`-style accent border on hover and sink on a click or a real key press; before the first press, G wears the 2px dashed target border. The held ⌥ (Alt) is sunk onto its edge and tinted Pale Key Tint, never greyed. ⌥ (Alt) and the four keys share one row; in a demo narrower than 380px the keys take the row and ⌥ (Alt) sits under them at full width. A footer row holds the open-dot legend, the Peek hint and Reset.
- **Mini Peek (landing):** holding ⌥ (Alt) alone for 400 ms while the demo is on screen (or pressing and holding its keycap) floats the overlay's tiles for the four demo keys over the demo page: an "⌥ (Alt) held" chip, then one tile per key with a small keycap and the name, open sites on Success Tile with a Success Border. Any other key, a click or a scroll first cancels it; releasing ⌥ (Alt) closes it, and on Windows that keyup is consumed once it has shown.

### Kbd
A 20px inline key chip: white, 1px `input` border with a 2px bottom border, 12px/500 Muted Ink. Used for ⌥, S, / and similar hints in running text.

### Inputs / Fields
- **Style:** white, 1px `input` border, 8–10px radius, 36–40px tall, 13px text.
- **Focus:** 2px `ring` outline (HUD) or shadcn's 3px `ring/50` (extension pages).
- **Error:** one inline destructive message; `aria-invalid` turns the border destructive.

### Cards / Containers
- **Corner Style:** 14–20px.
- **Background:** Key White on Desk Grey, 1px Hairline border, no shadow at rest.
- **Internal Padding:** 16–24px.

### Page Toast
A dark pill (Inverse, 14px radius, `shadow-lg`) at the HUD's toast region: a key chip (white/15 for free and errors, blue for saved, green for switched), the site's monogram, a truncated 13px message, an Inverse Link action ("Undo") and an optional ×. It never takes focus.

### Overlay (Peek and pinned)
A non-modal `div role="dialog"`: a white 20px-radius panel, 24px padding, `shadow-lg`, over a 40% graphite scrim. Pinned mode adds a 40px filter input; below sits a 4-column grid of overlay tiles (an md keycap, the name over what the key will do, the monogram) and a legend line with the open swatch.

### Navigation (landing page)
Brand mark + "SpeedLink" (18px/700) left, 15px/500 Graphite links right at 44px touch height, the small CTA at the end. On phones the links wrap to a full-width row and the nav CTA hides.

## Do's and Don'ts

### Do:
- **Do** draw any key, shortcut or chord with the keycap shape and its solid bottom edge, at one of the five KeyCap sizes.
- **Do** represent every site as a Monogram tile coloured by `tileHue`; take the hue from the domain function, never pick one by hand.
- **Do** snap every value to `src/assets/tokens.css` and the Tailwind scale; merge classes with `cn` from `@/lib/cn`.
- **Do** keep HUD UI inline and self-contained in its shadow root: our own `div role="dialog"`, a plain inline filter input, `PageToast`.
- **Do** show ⌥ / Alt through the platform-labels helper, and on the landing page as "⌥ (Alt)".
- **Do** use real captures of the build (`site/media/`, `store/`) for product imagery.

### Don't:
- **Don't** use favicons anywhere; the monogram tile is the only site icon.
- **Don't** use arbitrary values like `w-[37px]`; snap to the nearest token.
- **Don't** use Keystroke Blue as decoration, or green for anything but "open now".
- **Don't** put soft drop shadows on keys or cards at rest; keys get a solid edge, cards get a hairline.
- **Don't** load fonts or anything else from another origin, on the landing page or in the HUD.
- **Don't** use Sonner, Radix portals, dialogs, popovers or focus traps in the HUD.
- **Don't** add a dark theme to extension surfaces without a spec change; dark currently exists only on the landing and privacy pages (`site/`).
