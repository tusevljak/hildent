import Navbar from "./Navbar";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale, RouteKey } from "@/lib/i18n";

// Serverski omotač: klijentskom Navbar-u šalje samo tekstove koji mu trebaju,
// da se ceo rečnik ne bi pakovao u JS za browser.
export default function SiteHeader({ lang, page, sub }: { lang: Locale; page: RouteKey; sub?: string }) {
  const t = getDictionary(lang);
  return (
    <Navbar
      lang={lang}
      page={page}
      sub={sub}
      t={{ ...t.nav, phoneDisplay: t.common.phoneDisplay, bookExam: t.common.bookExam }}
    />
  );
}
