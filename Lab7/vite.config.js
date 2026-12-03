import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./",
  plugins: [react(), {
    name: "standalone-html",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler: html => html.replace(/type="module" crossorigin/g, "defer").replace(/rel="stylesheet" crossorigin/g, 'rel="stylesheet"')
    }
  }],
  build: { modulePreload: false }
});
