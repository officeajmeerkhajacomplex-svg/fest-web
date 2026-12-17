# SIBĀQ 2026 homepage recreation

A responsive React/Vite recreation of the SIBĀQ 2026 illustrated homepage, based on the original public desktop scene assets and the desktop/mobile screenshots supplied for this project.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run assets:download
npm run dev
```

Open the local Vite URL printed in the terminal.

For a production build:

```bash
npm run build
npm run preview
```

## Publishing

The GitHub Actions workflow downloads the original public image assets, copies the typefaces into Vite's build graph, extracts the original desktop SVG vectors from the published scene module, and deploys the result to GitHub Pages. The Vite base path is configured for `/fest-web/`.

## Current recreation work

- Original desktop scene coordinates (1512 × 5376) are used for the illustrated layers.
- Original vector paths restore the brand wordmark, theme paragraph, hanging ropes, scene gradients, underwater path and matching statistics.
- A separate portrait artboard is used for mobile instead of simply shrinking the desktop layout.
- The rider, rope lines, camel, clouds, underwater fish, bubbles, lily pads, grass, rocks and decorative details have motion effects.
- The original Azurio and Baby Doll font files are downloaded during the Pages build when the source URLs are available.

## Known gaps

- The original mobile scene JavaScript was not part of the supplied desktop HAR. The mobile artboard is currently reconstructed from the mobile screenshot and captured responsive configuration; a mobile-mode HAR is still needed to match its exact coordinates and animations.
- The original theme-song audio was not present in the desktop capture. Capture a mobile-mode HAR while pressing the play control to identify the track and its request.
- The newsletter UI is present, but its private/authorised subscription endpoint is not connected.
- Downloads, Updates, Gallery, Results and Candidate pages remain follow-up work.
- This is an improving recreation, not yet a pixel-perfect port of the original implementation.

## Asset rights

The images, logos, fonts and any audio originate from the live SIBĀQ website. Public accessibility does not itself grant redistribution rights. Confirm you are authorised to republish those materials before using the public deployment outside your permitted scope.
