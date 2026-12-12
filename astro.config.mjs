import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { i18n, filterSitemapByDefaultLocale } from "astro-i18n-aut/integration";

const defaultLocale = "sk";
const locales = {
  sk: "sk-SK",
  en: "en-US",
};
// hreflang codes for the sitemap: plain language codes, matching the <head> alternates.
// Regional codes (en-US) would wrongly target US buyers instead of DE/AT/CZ.
const sitemapLocales = {
  sk: "sk",
  en: "en",
};
const redirectDefaultLocale = false;
// Production is svehlasro.sk at the root (Websupport); SITE_URL / BASE_PATH override it for other hosts.
const site = process.env.SITE_URL || "https://svehlasro.sk";
const configuredBase = process.env.BASE_PATH || "/";
const base = configuredBase.startsWith("/")
  ? configuredBase.replace(/\/+$/, "") || "/"
  : `/${configuredBase.replace(/\/+$/, "")}`;

// Redirect destinations are not base-prefixed by Astro, so prefix them here.
const basePrefix = base === "/" ? "" : base;

export default defineConfig({
  site,
  base,
  redirects: {
    "/sk": `${basePrefix}/`,
    "/sk/about": `${basePrefix}/about`,
    "/sk/contact": `${basePrefix}/contact`,
    "/sk/machines": `${basePrefix}/machines`,
    "/sk/parts": `${basePrefix}/parts`,
  },

  trailingSlash: "never",
  build: {
    format: "file",
  },

  integrations: [
    mdx(),

    i18n({
      locales,
      defaultLocale,
      redirectDefaultLocale,
      // Non-page endpoints are not translated.
      exclude: ["pages/api/**/*", "pages/robots.txt.ts"],
    }),
    sitemap({
      i18n: {
        locales: sitemapLocales,
        defaultLocale,
        redirectDefaultLocale,
      },
      filter: filterSitemapByDefaultLocale({ defaultLocale }),
    }),
  ],

  output: "static",

  // Astro 7 defaults to "jsx" whitespace handling; keep the previous output.
  compressHTML: true,

  vite: {
    plugins: [tailwindcss()],
  },
});
