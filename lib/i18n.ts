import type { Dictionary } from "@/content/types";

export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  ar: () => import("@/content/ar").then((m) => m.ar),
  en: () => import("@/content/en").then((m) => m.en),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();
