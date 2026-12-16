import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this project from /fest-web/.
// Keep root-relative paths for local development.
const base = process.env.GITHUB_ACTIONS ? "/fest-web/" : "/";

export default defineConfig({
  base,
  plugins: [react()],
});
