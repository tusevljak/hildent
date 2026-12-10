import { notFound } from "next/navigation";
import sr from "@/dictionaries/sr";
import en from "@/dictionaries/en";
import { isLocale, type Locale } from "@/lib/i18n";

export type { Dictionary } from "@/dictionaries/sr";

const dictionaries = { sr, en } as const;

export function getDictionary(lang: Locale) {
  return dictionaries[lang];
}

/** Čita [lang] iz params-a stranice/layout-a; nepoznat jezik -> 404. */
export async function getLang(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}
