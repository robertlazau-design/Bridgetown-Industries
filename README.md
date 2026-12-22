# Bridgetown Industries: website mockup

A design mockup of a new website for Bridgetown Industries (heavy truck and trailer repair, 23605 NE Halsey St, Suite C, Wood Village, OR). Built by Golden Boy Productions for review with the owner. Not the live site.

This is Mockup G, "the tool wall". Bridgetown stencils its name on the black boards its wrenches hang from, and on the mudflaps of trailers it fixes. The site is that wall: a stenciled board, eight wrenches, one per service. Take one down and its painted outline stays behind, the way a shadow board works. Each wrench has its own page, and it travels with you when you open it (Chrome, Edge and Safari; other browsers just load the page).

- Plain HTML, CSS and a little JavaScript. No build step: Vercel serves the folder as is. Every page shares `styles.css` and `script.js`.
- `noindex` everywhere (meta tag, `X-Robots-Tag` header and `robots.txt`) so the mockup never shows up in Google next to the real site.
- The estimate form is not connected. Pressing Send only shows a "mockup" note.
- `?pricing=off` hides the labor rate on that page.

## Pages

| Page | File |
| --- | --- |
| Home (the wall) | `index.html` |
| Engines | `engine-repair.html` |
| Brakes | `brake-repair.html` |
| Trailers | `trailer-repair.html` |
| Tires | `truck-tires.html` |
| Road calls | `roadside-repair.html` |
| Fleets | `fleet-service.html` |
| DOT checks | `dot-inspections.html` |
| Parts | `truck-parts.html` |
| The shop | `shop.html` |
| Not found | `404.html` |

The header, footer, estimate form and bottom rack are repeated in each file. Change one, change them all.

## Palette and type

- Shop wall `#ECEDEE`, board black `#161617`, toolbox red `#D3221B`. Red is only for calling the shop, plus the trailer's tape and tail lights in the footer.
- Bridgetown Stencil (`fonts/bridgetown-stencil.woff2`): our own cut of Archivo, with bridges placed to match the stencil on the shop's tool boards. Capitals, numbers and basic punctuation only.
- Archivo for reading. Both are SIL Open Font License 1.1 (`fonts/ARCHIVO-OFL.txt`).

## Photos

`stock/`: stand-ins from Unsplash (Unsplash License), saved in black and white, until we have real photos of the shop. None of them show Bridgetown, so they carry no captions, and the footer says they're stand-ins. Alt text describes what's in the picture. By @policromo, @orlandogp, @enginakyurt, @zanellelofty, @themrjaxon, @roblambertjr, @bhargavpanchal1986, @mavencostseg, @osarugue, @austin_7792, @josiahfarrow, @docvk03, @sijmen89, @loaldesign, @mitchel3uo, @ftodne, @jonathanborba, @npi and @heyquilia.

A "recent jobs" page waits for real photos. Stock can't stand in for work the shop did.

`wall/`: the wrench is a computer render made for this site. The wood grain, paint wear and wall texture are generated too.

## Facts on the pages

- From bridgetownindustries.com (read Dec 22, 2026): services, service area, free estimates, free trailer inspections, the DOT checklist, hours, the $110 typical labor rate, Daniel and Anna's numbers and emails, the owner quote, and the Troy McGuire and Alex Sham reviews (short excerpts).
- From Google Maps (checked Dec 10, 2026): 4.3 stars from 48 reviews, and Ali Z.'s review.
- Federal rules, linked on the page: tread depth (49 CFR 393.75), yearly inspections (49 CFR 396.17) and the 14-month report (FMCSA safety planner).
- "What you'd notice" lines on the engine and brake pages, and "Have this ready when you call", are general trade knowledge written by us. Daniel should read them before launch.

Waiting on Daniel:

- Road-call hours. The old site says 24 hours; the shop's posted hours are weekdays 8 to 6.
- Whether free trailer inspections are still offered.
- The "no repair without your OK" promise from Mockup F is left out until he agrees to it.

## Leftovers

`images/`, `icons.svg`, `vendor/` and the Sofia Sans fonts belong to Mockups D and F. These pages don't use them.
