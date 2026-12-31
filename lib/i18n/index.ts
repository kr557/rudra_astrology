import en from "./en";
import gu from "./gu";
import hi from "./hi";
import type { Dictionary } from "./types";

export type Locale = "gu" | "hi" | "en";

/** Gujarati is the default and lives at "/"; the others have their own URL. */
export const locales: { code: Locale; label: string; home: string }[] = [
  { code: "gu", label: "ગુજરાતી", home: "/" },
  { code: "hi", label: "हिन्दी", home: "/hi" },
  { code: "en", label: "English", home: "/en" },
];

export const dictionaries: Record<Locale, Dictionary> = { gu, hi, en };

export const homePath = (locale: Locale) => locales.find((l) => l.code === locale)!.home;

export function localeFromPath(pathname: string): Locale {
  const first = pathname.split("/")[1];
  return first === "hi" || first === "en" ? first : "gu";
}
