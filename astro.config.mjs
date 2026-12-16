import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";

export default defineConfig({
  site: "https://vcarpio.dev",
  redirects: {
    "/curious":"/partner/",
    "/ca/curious":"/ca/partner/",
    "/en/curious":"/en/partner/",
  },
  output: "server",
  adapter: vercel({ webAnalytics: { enabled: true } }),
});
