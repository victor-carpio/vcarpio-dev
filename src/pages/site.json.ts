import { locales, type Locale } from "../data/copy";
import { siteMap } from "../data/views";

export const prerender = true;
export const GET = () =>
  Response.json({
    origin: "https://vcarpio.dev",
    languages: Object.fromEntries(
      (Object.keys(locales) as Locale[]).map((lang) => [lang, siteMap(lang)]),
    ),
  });
