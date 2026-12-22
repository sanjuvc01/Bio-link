# Sanju VC — Cinematic Personal Archive (v3)

A responsive, static personal website built with HTML, CSS and vanilla JavaScript.

## Run locally

1. Extract the ZIP.
2. Open `index.html` in a modern browser, or run a local server from this folder:
   - Python: `python -m http.server 8000`
   - Then visit `http://localhost:8000`.

## Deploy to Vercel

Upload the contents of this folder to the existing `Bio-link` GitHub repository (keep `index.html`, `styles.css`, `script.js` and `assets/` at the repository root). Vercel can deploy it as a static site with no build command and no output directory setting required.

## Included

- Full-screen portrait hero with black-and-white to colour entrance transition.
- Mobile navigation and phone-first responsive layouts.
- About section with the Batman call-sign reference.
- Six typographic cinema / television cards.
- Formula 1 feature image of Max Verstappen at the 2026 Chinese Grand Prix Sprint Qualifying.
- Direct Spotify track embeds for the five requested songs.
- SVG-style platform marks and existing social URLs.
- Scroll reveals and reduced-motion support.

## Notes

- Spotify embeds are playable inside the page; playback is controlled by Spotify and may require account access.
- The Max Verstappen photograph is by Liauzh, licensed CC BY 4.0. Attribution and source link are included beside the image in the F1 section.
- Film/series tiles are original typographic designs, not official poster reproductions. Each links to its IMDb title page.
- External fonts and the Max Verstappen photograph require an internet connection. The profile photo and favicon are bundled locally.


V3.2 changes: restored the V1 mouse-following spotlight effect on film/social cards (no replacement dot/ring cursor); updated Max Verstappen image to a 2026 Chinese GP photo under CC BY 4.0; added fixed-width Spotify wrappers using Spotify's 280px minimum embed width guidance for iPhone layouts.


V3.3 changes: portrait remains black-and-white until the desktop pointer enters the image, then returns to black-and-white on pointer leave. Spotify embeds use full-width 352px players on mobile, including iPhone 16 viewport sizes.

### V3.4 music spacing update
Spotify embeds are back to Spotify's compact 152px audio-player height. Removed the oversized 352px iframe height that caused large blank gaps between tracks, and tightened spacing on mobile.
