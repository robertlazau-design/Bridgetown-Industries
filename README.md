# Bridgetown Industries: website mockup

A one-page design mockup of a new homepage for Bridgetown Industries (heavy truck and trailer repair, 23605 NE Halsey St, Suite C, Wood Village, OR). Built by Golden Boy Productions for review with the owner. Not the live site.

This is Mockup G, "the tool wall". Bridgetown stencils its name on the black boards its wrenches hang from, and on the mudflaps of trailers it fixes. The page is that wall: a stenciled board, eight wrenches, one per service. Take one down and its painted outline stays behind, the way a shadow board works.

- Plain HTML, CSS and a little JavaScript. No build step: Vercel serves the folder as is.
- `noindex` everywhere (meta tag, `X-Robots-Tag` header and `robots.txt`) so the mockup never shows up in Google next to the real site.
- The estimate form is not connected. Pressing Send only shows a "mockup" note.
- Every wrench has its own link: `#engines`, `#brakes`, `#trailers`, `#tires`, `#road-calls`, `#fleets`, `#dot`, `#parts`.
- `?pricing=off` hides the $110/hr labor rate.

## Palette and type

- Shop wall `#ECEDEE`, board black `#161617`, toolbox red `#D3221B`. Red is only for calling the shop, plus the trailer's tape and tail lights in the footer.
- Bridgetown Stencil (`fonts/bridgetown-stencil.woff2`): our own cut of Archivo, with bridges placed to match the stencil on the shop's tool boards. Capitals, numbers and basic punctuation only.
- Archivo for reading. Both are SIL Open Font License 1.1 (`fonts/ARCHIVO-OFL.txt`).

## Photos

All photos are the shop's own, from the gallery at bridgetownindustries.com, shown in black and white. They load straight from the old site's Squarespace image server.

**Before the old Squarespace plan is cancelled, get the original files from Daniel and move them into this repo.** They stop loading when that plan ends. Several are screenshots of Instagram posts, so originals will also look sharper.

Customer names (PSE, Statewide, Redmond) and some plates are visible in the photos, as they are on the old site. Ask Daniel if that's still fine.

`wall/`: the wrench is a computer render made for this site. The wood grain, paint wear and wall texture are generated too.

## Facts on the page

Services, service area, free estimates, the DOT checklist and the owner's name come from bridgetownindustries.com (read Dec 22, 2026). Address, hours, labor rate and the Google rating (4.3 from 48 reviews) carry over from the previous mockup, checked on Google Maps on Dec 10, 2026. Reviews are short excerpts: Troy McGuire and Alex Sham from the old site's About page, Ali Z. from Google.

Waiting on Daniel:

- Road-call hours. The old site says 24 hours; the shop's posted hours are weekdays 8 to 6.
- Whether to post the $110/hr rate.
- The "no repair without your OK" promise from Mockup F is left out until he agrees to it.

## Leftovers

`images/`, `icons.svg`, `vendor/` and the Sofia Sans fonts belong to Mockups D and F. This page doesn't use them.
