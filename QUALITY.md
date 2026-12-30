# MEMORIAL — motion and mobile update (2026-12-30)

Base: `6313cb7c83a44bbe0b1ff529d76596154db5cfe9`. This branch is a review candidate, not a deployed version. All five designs and original media, Bulgarian/English content and local enquiry draft are retained. The storefront still does not send enquiries or integrate with an orders backend.

## Changes
- Hero: one displayed-scene state for frame, title, banner, tint, selected control and indicator; wrap and microscopic scroll events do not leave a fractional selection; stable sticky travel, resize preservation and scoped gestures/keyboard.
- Craft/layers: matching photograph and text opacity, discrete visible state, pause offscreen and compact reduced-motion sections.
- Mobile: native section menu with four original navigation links, five-design selector, 44 px controls, readable labels, stable viewport height and grid-based content/control separation. Original full-width layout retained.
- Assets: the original PNG and JPG files are untouched; lossless, decoded-pixel-identical WebP versions of the two hero sheets are referenced; mobile-only 1024 px WebP texture derived from original wood.jpg. The three referenced media assets at narrow widths total 4,057,658 bytes vs 8,831,227 bytes for the originals (54.05% smaller; not a measured total page transfer).

## Verification
- `node --test tests/motion-regression.test.cjs` — 10 passing deterministic BG/EN tests; `node --check` all root JS files.
- Local Chrome desktop 1363×936: all five designs selected; BG→EN; wrap 01→04→01 observed matching caption, indicator and selected banner. 
- Local Chrome narrow iframe viewports 320×568, 375×667, 390×844: five-design select visible; four section links in menu; 44×44 arrows and swatches; menu closed after craft navigation. At each size the measured chapter bottom precedes track top; in Layers the text bottom precedes steps top. No horizontal overflow observed in these three viewport samples.
- These are local Chrome and deterministic tests, not physical Safari/iPhone, full accessibility certification, measured network performance, or production hosting tests. No real photos, enquiries, orders or payments sent.
