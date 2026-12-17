# Feliz-Dia 2K26 — Ajmeer Khaja Educational Complex

Official fest landing-page recreation for **Feliz-Dia**, the intra-campus fest of **Ajmeer Khaja Educational Complex (AKEC)**.

**Theme:** Propagating Potentials.

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run assets:download
npm run assets:vectors
npm run dev
```

Vite prints the local address in the terminal.

## Build and preview

```bash
npm run build
npm run preview
```

## Publishing

GitHub Actions downloads the complete illustration library referenced by the original SIBĀQ scene (the old files are intentionally retained), includes the user-provided AKEC/Feliz-Dia logo assets, and publishes the site to GitHub Pages.

The Pages build runs on `main` and `feat/akec-feliz-dia-official-site`. The Vite base path is `/fest-web/`.

## Recovered mobile layout

The mobile scene was recovered from the supplied Chrome HAR file. Its original artboard is **402 × 4720** and uses its own image coordinates and mobile-specific artwork, rather than scaling the desktop canvas. The mobile scene includes its original clouds, rider, camel, rocks, water, fish, bubbles, lily pads and footer illustration.

## Current page content

- Feliz-Dia 2K26 lockup and “Propagating Potentials” theme.
- Ajmeer Khaja Educational Complex identity.
- Official website and fest-management portal links.
- Address: Ajmeer Nagar, Pallur, Desamangalam, Thrissur 679532, Kerala, India.
- Phone: +91 96059 77090.
- Email: office.ajmeerkhajacomplex@gmail.com.
- YouTube discovery link for Khaja Hazrath. No Instagram account is linked until an official handle is confirmed.

## Follow-up integrations

The fest portal remains the source for programme management and registrations. This landing page links to it; it does not duplicate the management app or invent a new event-registration backend. Add the actual Instagram URL, social handles, fest schedule and programme details when those official details are ready.

## Asset preservation

All existing SIBĀQ raster assets, fonts and decorative vectors remain in the repository. SIBĀQ-specific names, numbers, contact details and copy are no longer rendered on the Feliz-Dia page. The AKEC and Feliz-Dia logos were added as separate assets.

