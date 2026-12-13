import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://aurocue.github.io",
  base: "/aurocue-site",
  output: "static",
  integrations: [
    sitemap({
      filter: (page) => page !== "https://aurocue.github.io/aurocue-site",
    }),
  ],
  build: {
    inlineStylesheets: "auto",
  },
});
