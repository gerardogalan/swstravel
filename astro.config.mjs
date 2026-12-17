import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://swstravel.ca",
  base: "/",
  trailingSlash: "never",
  // Flat HTML so GitHub Pages serves /contact from contact.html on a direct load.
  build: {
    format: "file",
  },
});
