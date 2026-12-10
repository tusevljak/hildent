// Jezici i adrese sajta. Ovaj fajl je bezbedan i za klijentske komponente
// (nema server-only importa) — koriste ga i proxy.ts i Navbar.

export const locales = ["sr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "sr";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// Ključ stranice = ime foldera u app/[lang]/. Srpske adrese su iste kao folderi,
// engleske imaju svoje (lepše za SEO i za strane pacijente).
export const routes = {
  home: { sr: "", en: "" },
  "o-nama": { sr: "o-nama", en: "about" },
  usluge: { sr: "usluge", en: "services" },
  recenzije: { sr: "recenzije", en: "reviews" },
  kontakt: { sr: "kontakt", en: "contact" },
  zakazivanje: { sr: "zakazivanje", en: "booking" },
  blog: { sr: "blog", en: "blog" },
} as const;

export type RouteKey = keyof typeof routes;

/**
 * Javna adresa stranice na datom jeziku.
 * localePath("sr", "o-nama") -> "/o-nama"
 * localePath("en", "o-nama") -> "/en/about"
 * localePath("en", "blog", "neki-post") -> "/en/blog/neki-post"
 */
export function localePath(lang: Locale, key: RouteKey, sub?: string): string {
  const seg = routes[key][lang];
  const parts = [lang === defaultLocale ? "" : lang, seg, sub ?? ""].filter(Boolean);
  return "/" + parts.join("/");
}

/** Engleski segment adrese -> ime foldera (npr. "about" -> "o-nama"). */
export const enSegmentToFolder: Record<string, string> = Object.fromEntries(
  Object.values(routes)
    .filter((r) => r.en && r.en !== r.sr)
    .map((r) => [r.en, r.sr]),
);

/** Ime foldera -> engleski segment (npr. "o-nama" -> "about"). */
export const folderToEnSegment: Record<string, string> = Object.fromEntries(
  Object.entries(enSegmentToFolder).map(([en, folder]) => [folder, en]),
);

/** hreflang alternativne adrese za metadata (canonical + languages). */
export function alternatesFor(lang: Locale, key: RouteKey, sub?: string) {
  return {
    canonical: localePath(lang, key, sub),
    languages: {
      sr: localePath("sr", key, sub),
      en: localePath("en", key, sub),
      "x-default": localePath("sr", key, sub),
    },
  };
}
