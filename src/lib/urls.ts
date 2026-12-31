import { Locale, locales } from "@/i18n/locales";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.stayfuengirola.com";
// The production apex permanently redirects to www. Keep explicit preview URLs intact.
export const siteUrl = configuredSiteUrl.replace(/^https:\/\/stayfuengirola\.com\/?$/, "https://www.stayfuengirola.com").replace(/\/$/, "");

export function localizedPath(locale: Locale, hash = "") {
  return `/${locale}${hash}`;
}

export function alternateLanguages(hash = "") {
  return {
    ...Object.fromEntries(locales.map((locale) => [locale, `${siteUrl}${localizedPath(locale, hash)}`])),
    "x-default": `${siteUrl}${localizedPath("en", hash)}`
  };
}
