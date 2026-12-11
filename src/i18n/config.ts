import sr from "./sr";
import en from "./en";

export const locales = ["sr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "sr";

export function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

export function getDictionary(locale: Locale) {
  return locale === "en" ? en : sr;
}

export type { Dict } from "./sr";
