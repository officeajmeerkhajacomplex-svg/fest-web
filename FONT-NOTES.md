# Font notes

The captured site stylesheet references these families:

- **Azurio** — main serif family, with several weights; the original site referenced `AzurioTrial-*.otf` files.
- **Baby Doll** — display typeface referenced from `/fonts/BABYDOLL/BabyDoll.ttf`.
- **Permanent Marker** and **Babylonica** — loaded from Google Fonts.

The original Azurio and Baby Doll font binaries are not bundled. Obtain them from a source whose licence permits your use, place them under `public/fonts/`, and add the corresponding `@font-face` declarations to `src/styles.css` for a closer match.
