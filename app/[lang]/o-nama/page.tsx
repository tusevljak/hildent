import type { Metadata } from "next";
import OrbitDecor from "@/components/OrbitDecor";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, MapPin, Phone } from "lucide-react";
import { getDictionary, getLang } from "@/lib/dictionaries";
import { alternatesFor, localePath } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLang(params);
  const t = getDictionary(lang).about;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternatesFor(lang, "o-nama"),
  };
}

export default async function ONamaPage({ params }: Props) {
  const lang = await getLang(params);
  const d = getDictionary(lang);
  const t = d.about;

  return (
    <>
      <SiteHeader lang={lang} page="o-nama" />

      {/* HERO */}
      <section
        className="pt-40 pb-24 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #F0F8FA 0%, #ffffff 70%)" }}
      >
        <OrbitDecor className="top-[-140px] right-[-140px] w-[560px] h-[560px]" />
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#008cb2" }}>
                {t.eyebrow}
              </span>
              <h1
                className="font-extrabold mt-2 mb-6 leading-tight"
                style={{ fontSize: "clamp(40px, 6vw, 72px)", color: "#1A1A1A" }}
              >
                Hildent –<br />
                <span style={{ color: "#008cb2" }}>{t.titleAccent}</span>
              </h1>
              <p className="text-lg font-light leading-relaxed" style={{ color: "#6B6B6B" }}>
                {t.intro}
              </p>
            </div>
            <div
              className="relative rounded-2xl overflow-hidden aspect-[4/3]"
              style={{ boxShadow: "var(--shadow-lg)" }}
            >
              <Image
                src="/images/toplina-3.webp"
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

      {/* DR BRATIĆ */}
      <section className="py-24" style={{ background: "#fff" }}>
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Dr Bratić portret */}
            <div
              className="relative rounded-2xl overflow-hidden aspect-[3/4]"
              style={{ boxShadow: "var(--shadow-lg)" }}
            >
              <Image
                src="/images/o-nama-2.jpg"
                alt={t.doctorImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#008cb2" }}>
                {t.doctorEyebrow}
              </span>
              <h2 className="text-4xl font-bold mt-2 mb-2" style={{ color: "#1A1A1A" }}>
                Dr Igor Bratić
              </h2>
              <p className="text-base font-medium mb-6" style={{ color: "#008cb2" }}>
                {t.doctorRole}
              </p>
              <p className="text-base leading-relaxed mb-4" style={{ color: "#6B6B6B" }}>
                {t.doctorP1}
              </p>
              <p className="text-base leading-relaxed mb-8" style={{ color: "#6B6B6B" }}>
                {t.doctorP2}
              </p>

              <div className="flex flex-col gap-3 mb-8">
                {t.doctorList.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={16} style={{ color: "#008cb2" }} />
                    <span className="text-sm font-medium" style={{ color: "#1A1A1A" }}>{item}</span>
                  </div>
                ))}
              </div>

              <a
                href={localePath(lang, "zakazivanje")}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold text-white transition-all hover:-translate-y-0.5"
                style={{ background: "#f9a11b" }}
              >
                {d.common.bookExam}
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM PHOTO */}
      <section className="py-24" style={{ background: "#fff" }}>
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-16 items-center">
            <div
              className="relative rounded-2xl overflow-hidden aspect-[3/4]"
              style={{ boxShadow: "var(--shadow-lg)" }}
            >
              <Image
                src="/images/DSCF2558.jpg"
                alt={t.teamImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#008cb2" }}>
                {t.teamEyebrow}
              </span>
              <h2 className="text-4xl font-bold mt-2 mb-6" style={{ color: "#1A1A1A" }}>
                {t.teamTitle}
              </h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: "#6B6B6B" }}>
                {t.teamP1}
              </p>
              <p className="text-base leading-relaxed" style={{ color: "#6B6B6B" }}>
                {t.teamP2}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-24" style={{ background: "#F0F8FA" }}>
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#008cb2" }}>
              {t.valuesEyebrow}
            </span>
            <h2 className="text-4xl font-bold mt-2" style={{ color: "#1A1A1A" }}>
              {t.valuesTitle}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.values.map((v, i) => (
              <div
                key={v.title}
                className="rounded-xl p-6 bg-white"
                style={{ boxShadow: "var(--shadow-sm)" }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-lg mb-4"
                  style={{ background: "#008cb2" }}
                >
                  {i + 1}
                </div>
                <h3 className="font-semibold text-base mb-2" style={{ color: "#1A1A1A" }}>
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6B6B6B" }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="py-24" style={{ background: "#fff" }}>
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#008cb2" }}>
                {t.locationEyebrow}
              </span>
              <h2 className="text-4xl font-bold mt-2 mb-6" style={{ color: "#1A1A1A" }}>
                {t.locationTitle}
              </h2>
              <p className="text-base leading-relaxed mb-8" style={{ color: "#6B6B6B" }}>
                {t.locationText}
              </p>
              <div className="flex flex-col gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <MapPin size={18} style={{ color: "#008cb2" }} />
                  <span className="text-sm font-medium" style={{ color: "#1A1A1A" }}>{d.common.addressCenter}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} style={{ color: "#008cb2" }} />
                  <a href="tel:+381653223093" className="text-sm font-medium hover:underline" style={{ color: "#1A1A1A" }}>
                    +381 65 32 23 093
                  </a>
                </div>
              </div>
              <Link
                href={localePath(lang, "kontakt")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold text-white transition-all hover:-translate-y-0.5"
                style={{ background: "#008cb2" }}
              >
                {t.contactUs}
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* Map embed */}
            <div className="rounded-2xl overflow-hidden" style={{ height: "400px", boxShadow: "var(--shadow-lg)" }}>
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2830.5!2d20.457!3d44.819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zSGlsYW5kYXJza2EgMTA!5e0!3m2!1s${lang}!2srs!4v1`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: "#008cb2" }}>
        <div className="max-w-content mx-auto px-6 lg:px-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t.ctaTitle}
          </h2>
          <p className="text-base mb-8 max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.8)" }}>
            {t.ctaText}
          </p>
          <a
            href={localePath(lang, "zakazivanje")}
            className="px-8 py-3.5 rounded-md font-semibold text-white transition-all hover:-translate-y-0.5 inline-block"
            style={{ background: "#f9a11b" }}
          >
            {d.common.bookExam} →
          </a>
        </div>
      </section>

      <Footer lang={lang} />
    </>
  );
}
