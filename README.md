# SIBĀQ 2026 homepage recreation

Responsive React/Vite recreation of the SIBĀQ 2026 homepage, based on desktop and mobile screenshots and the public assets referenced in a Chrome DevTools HAR capture.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run assets:download
npm run dev
```

Open the local URL printed by Vite.

For a production build:

```bash
npm run build
npm run preview
```

## What's included

- Seven vertically scrolling homepage scenes.
- Responsive desktop and mobile layouts.
- Asset manifest and a downloader for the original public image/SVG assets.
- Floating navigation, visual music control, and newsletter form UI.

## Asset handling

By default, images load from the original public host at `https://www.sibaq.in/assets/`. Run `npm run assets:download` to download the files listed in `public/asset-manifest.json` into `public/assets/` and switch the app to local assets through `.env.local`.

The desktop HAR did not include the original theme-song audio, so the music control is informational until an authorised audio file is supplied. The captured source does not establish permission to republish the original artwork, logos, fonts, or audio. Confirm you have the necessary rights before deploying or redistributing those materials.

## Current scope and limitations

- The current implementation is a first-pass homepage recreation, not a pixel-perfect port.
- Original 3D scene rendering and some motion have been approximated with CSS and layered artwork.
- The mobile-specific HAR has not yet been captured.
- Newsletter submission is UI-only and needs an authorised endpoint.
- Downloads, Updates, Gallery, Result, and Candidate pages are not yet implemented.
- Original Azurio and Baby Doll font files are not bundled. See `FONT-NOTES.md`.
