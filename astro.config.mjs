import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://mohdfahd.github.io",
  i18n: {
    locales: ["en", "ar"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false },
  },
});
