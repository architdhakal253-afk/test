import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  // Share dist between Capacitor's root and GitHub Pages project subpaths.
  base: "./",
  plugins: [react(), tailwindcss()],
  build: { target: "es2020" },
});
