# Asset usage

`public/asset-manifest.json` records the original public source URL and MIME type for each recovered image/SVG used by the homepage.

The homepage loads these assets from `https://www.sibaq.in/assets/` by default. Run `npm run assets:download` to mirror them locally into `public/assets/`; the command sets `VITE_ASSET_BASE=/assets/` in the ignored `.env.local` file.

Public accessibility does not itself grant permission to redistribute an asset. Confirm appropriate rights for the artwork, logos, fonts, and any future audio before publishing or deploying this recreation.
