# Bridgetown Industries: website mockup

A one-page design mockup of a new homepage for Bridgetown Industries (heavy truck and trailer repair, 23605 NE Halsey St, Suite C, Wood Village, OR). Built by Golden Boy Productions for review with the owner. Not the live site.

This is Mockup F: cobalt, steel and concrete, big condensed type over full-bleed photos. It was designed from scratch after the owner said the first mockup looked AI-made.

Color: navy ink #0B1020 and cobalt #1F3BD1 carry the structure on white and cool concrete #EDF0F6. One accent, signal orange #FF7A1A (hue 25°, a split-complement of cobalt's 231°), is kept to about 10% of the page and used only for actions and the things to notice: the quote and call buttons, the "You reply yes" step, star ratings and the phone button. Navy text on the orange is 7.3:1.

- Plain HTML, CSS and a little JavaScript. No build step: Vercel serves the folder as is.
- `noindex` everywhere (meta tag, `X-Robots-Tag` header and `robots.txt`) so the mockup never shows up in Google next to the real site.
- The quote form is not connected. Pressing Send only shows a "mockup" note.
- A small "Mockup" button (bottom left) opens switches for the posted $110/hr rate and the OK-first promise. The same switches work in the link: `?pricing=off`, `?promise=off`, and `?bar=off` hides the button.
- Phones get a round call button in the bottom right corner.

## Open-source pieces

- Type: Sofia Sans and Sofia Sans Extra Condensed, SIL Open Font License 1.1 (`fonts/OFL.txt`), self-hosted from Fontsource.
- Icons: Tabler Icons, MIT (`vendor/TABLER-ICONS-LICENSE`), as one sprite in `icons.svg`.
- Checks run before review: html-validate, axe-core, Lighthouse and linkinator.

## Photos

Stand-ins from Unsplash (Unsplash License), loaded straight from images.unsplash.com until we shoot the real shop, trucks and crew:

- Hero: blue Kenworth on a wet road, by @zetong
- Engines: Cummins under an open hood, by @policromo
- Brakes and suspension: mechanic with a headlamp, by @stenrademaker
- Trailers: welder, by @roblambertjr
- Tires: hands on a tire, by @jimmynilssonmasth
- Road calls: red semi on a highway, by @themrjaxon
- The shop: workers at a bay door, by @andrewleu

The older stock photos in `images/` belong to Mockup D and aren't used by this page.

## Assets

- `logo/`: the Bridgetown logo, traced to SVG from the image on bridgetownindustries.com (`bridgetown-logo-original.png` is that image). Swap in the original artwork file when we get it.
- The header and footer use the gear mark and the wordmark as two files (`bridgetown-mark*.svg`, `bridgetown-wordmark*.svg`) so the mark can crank like a wrench: once after the page loads and again on hover or keyboard focus. It stays still for people who turn on reduced motion.
- `og-image.jpg`: the link preview card.

## Facts on the page

Address, phone, hours, labor rate, makes, services and "since 2014" come from the current site and Google profile. The Google rating (4.3 from 48 reviews) and Ali Z.'s review were checked on Google Maps on Dec 10, 2026. Road-call hours are a placeholder until the owner confirms them.
