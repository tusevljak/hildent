import type { MetadataRoute } from "next";
import { localePath, type RouteKey } from "@/lib/i18n";

// Svaka stranica ulazi na oba jezika, sa hreflang alternativama.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://hildent.rs";
  const keys: RouteKey[] = ["home", "o-nama", "usluge", "recenzije", "kontakt", "zakazivanje"];
  return keys.flatMap((key) => {
    const languages = {
      sr: base + localePath("sr", key),
      en: base + localePath("en", key),
    };
    return (["sr", "en"] as const).map((lang) => ({
      url: languages[lang],
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: key === "home" ? (lang === "sr" ? 1 : 0.9) : lang === "sr" ? 0.8 : 0.7,
      alternates: { languages },
    }));
  });
}
