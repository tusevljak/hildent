import type { Metadata } from "next";
import OrbitDecor from "@/components/OrbitDecor";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import ServicesAccordionList from "@/components/ServicesAccordionList";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { getDictionary, getLang } from "@/lib/dictionaries";
import { alternatesFor, localePath } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLang(params);
  const t = getDictionary(lang).services;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternatesFor(lang, "usluge"),
  };
}

export default async function UslugePage({ params }: Props) {
  const lang = await getLang(params);
  const d = getDictionary(lang);
  const t = d.services;

  return (
    <>
      <SiteHeader lang={lang} page="usluge" />

      {/* HERO */}
      <section
        className="pt-40 pb-24 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #F0F8FA 0%, #ffffff 70%)" }}
      >
        <OrbitDecor className="top-[-140px] right-[-140px] w-[560px] h-[560px]" />
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-center">
            <div className="reveal">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#008cb2" }}>
                {t.eyebrow}
              </span>
              <h1
                className="font-extrabold mt-2 mb-6 leading-tight"
                style={{ fontSize: "clamp(40px, 6vw, 72px)", color: "#1A1A1A" }}
              >
                {t.title[0]}<br />
                <span style={{ color: "#008cb2" }}>{t.title[1]}</span>
              </h1>
              <p className="text-lg font-light leading-relaxed mb-8" style={{ color: "#6B6B6B" }}>
                {t.intro}
              </p>
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm"
                style={{ background: "rgba(249,161,27,0.12)", color: "#C77E00" }}
              >
                <Clock size={14} />
                {t.priceNote}
              </div>
            </div>
            <div
              className="relative rounded-2xl overflow-hidden aspect-[4/5] reveal"
              style={{ boxShadow: "var(--shadow-lg)" }}
            >
              <Image
                src="/images/FUJI6433.jpg"
                alt={t.heroImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES ACCORDION */}
      <section className="py-16 pb-24" style={{ background: "#fff" }}>
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <ServicesAccordionList lang={lang} t={d.servicesList} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: "#008cb2" }}>
        <div className="max-w-content mx-auto px-6 lg:px-16 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {t.ctaTitle}
          </h2>
          <p className="text-base mb-8 max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.8)" }}>
            {t.ctaText}
          </p>
          <a
            href={localePath(lang, "zakazivanje")}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md font-semibold text-white transition-all hover:-translate-y-0.5"
            style={{ background: "#f9a11b" }}
          >
            {t.ctaButton}
            <ArrowRight size={15} />
          </a>
        </div>
      </section>

      <Footer lang={lang} />
    </>
  );
}
