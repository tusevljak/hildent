import Link from "next/link";
import { lang as rootLang } from "next/root-params";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import OrbitDecor from "@/components/OrbitDecor";
import { getDictionary } from "@/lib/dictionaries";
import { defaultLocale, isLocale, localePath } from "@/lib/i18n";

export default async function NotFound() {
  const raw = await rootLang();
  const lang = raw && isLocale(raw) ? raw : defaultLocale;
  const t = getDictionary(lang).notFound;

  return (
    <>
      <SiteHeader lang={lang} page="home" />
      <section
        className="pt-48 pb-32 relative overflow-hidden min-h-[70vh] flex items-center"
        style={{ background: "linear-gradient(135deg, #F0F8FA 0%, #ffffff 70%)" }}
      >
        <OrbitDecor className="top-[-140px] right-[-140px] w-[560px] h-[560px]" />
        <div className="max-w-content mx-auto px-6 lg:px-16 text-center relative z-10">
          <p className="font-extrabold" style={{ fontSize: "clamp(64px, 10vw, 120px)", color: "#008cb2", lineHeight: 1 }}>
            404
          </p>
          <h1 className="text-3xl font-bold mt-4 mb-3" style={{ color: "#1A1A1A" }}>
            {t.title}
          </h1>
          <p className="text-base mb-8" style={{ color: "#6B6B6B" }}>
            {t.text}
          </p>
          <Link
            href={localePath(lang, "home")}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold text-white transition-all hover:-translate-y-0.5"
            style={{ background: "#008cb2" }}
          >
            {t.home}
          </Link>
        </div>
      </section>
      <Footer lang={lang} />
    </>
  );
}
