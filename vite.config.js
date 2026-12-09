import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages sirve el sitio en /personal-portfolio/
  base: process.env.GITHUB_ACTIONS ? "/personal-portfolio/" : "/",
  build: {
    outDir: "dist",
  },
  preview: {
    port: 4173,
  },
});
