# Bridgetown Industries: website mockup

A one-page design mockup of a new homepage for Bridgetown Industries (truck and trailer repair, 23605 NE Halsey St, Suite C, Wood Village, OR). Built by Golden Boy Productions for review with the owner. Not the live site.

This is Mockup E: brick (#5D1C1B) and cream (#F2E8D0), photo-led, after the owner said Mockup D looked too AI-made.

- Plain HTML, CSS and a little JavaScript. No build step: Vercel serves the folder as is.
- `noindex` everywhere (meta tag, `X-Robots-Tag` header and `robots.txt`) so the mockup never shows up in Google next to the real site.
- Both forms (the call-back bar under the hero and the full quote form) are not connected. Pressing send only shows a "mockup" note.
- A small "Mockup" button (bottom left) opens switches for the posted $110/hr rate and the approve-first promise. The same switches work in the link: `?pricing=off`, `?promise=off`, and `?bar=off` hides the button.
- Phones get a fixed "Call the shop / Directions" bar at the bottom.

## Open-source pieces

- Type: Onest, SIL Open Font License 1.1 (`fonts/OFL.txt`), self-hosted from Fontsource.
- Icons: Phosphor Icons, MIT (`vendor/PHOSPHOR-LICENSE`), as one sprite in `icons.svg`.
- Map: Leaflet 1.9.4, BSD-2 (`vendor/leaflet/LICENSE`), with OpenStreetMap tiles (© OpenStreetMap contributors). It loads only when the map scrolls near the screen.
- Photos: graded with ImageMagick and encoded to WebP and JPEG with sharp (`images/graded/`).
- Checks run before review: html-validate, axe-core, Lighthouse and linkinator.

## Assets

- `logo/`: the Bridgetown logo, traced to SVG from the image on bridgetownindustries.com (`bridgetown-logo-original.png` is that image). Swap in the original artwork file when we get it.
- `images/graded/`: free stock photos from Unsplash (Unsplash License), stand-ins until we shoot the real shop, trucks and crew. `images/` still holds the ungraded copies Mockup D used.
- `og-image.jpg`: link preview, a screenshot of this hero.

## Facts on the page

Address, phone, hours, labor rate, makes, services and "since 2014" come from the current site and Google profile. The Google rating (4.3 from 48 reviews), the Ali Z. review and the map pin (plus code GHQH+5W Wood Village) were checked on Google Maps on Dec 10, 2026. Road-call hours are a placeholder until the owner confirms them.
