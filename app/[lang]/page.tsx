import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import OrbitDecor from "@/components/OrbitDecor";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, ParkingCircle, ArrowRight, CheckCircle, ExternalLink } from "lucide-react";
import ReviewsSlider from "@/components/ReviewsSlider";
import { getDictionary, getLang } from "@/lib/dictionaries";
import { alternatesFor, localePath } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLang(params);
  return { alternates: alternatesFor(lang, "home") };
}

const featuredIcons = [
  "/brand/planeta-plava.svg",
  "/brand/planeta-zuta.svg",
  "/brand/planeta-ljubicasta.svg",
  "/brand/planeta-zelena.svg",
];

export default async function HomePage({ params }: Props) {
  const lang = await getLang(params);
  const d = getDictionary(lang);
  const t = d.home;

  return (
    <>
      <SiteHeader lang={lang} page="home" />

      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #EFF8FA 0%, #ffffff 60%)" }}
      >
        <div
          className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
          style={{
            background: "linear-gradient(135deg, transparent 40%, rgba(0,140,178,0.06) 100%)",
          }}
        />

        {/* Planeta motiv — orbite + sjajevi */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <svg
            className="absolute -top-40 -right-40 w-[720px] h-[720px]"
            viewBox="0 0 400 400"
            fill="none"
          >
            <g stroke="#008cb2" strokeOpacity="0.13">
              <ellipse cx="200" cy="200" rx="190" ry="74" transform="rotate(-22 200 200)" strokeWidth="1.5" />
              <ellipse cx="200" cy="200" rx="150" ry="150" strokeWidth="1.5" strokeDasharray="2 10" />
              <circle cx="200" cy="200" r="96" strokeWidth="1.5" />
            </g>
          </svg>
          <svg className="absolute bottom-24 left-[8%] w-8 h-8 animate-sparkle" viewBox="0 0 24 24" fill="#f9a11b">
            <path d="M12 0C12.9 6.6 17.4 11.1 24 12 17.4 12.9 12.9 17.4 12 24 11.1 17.4 6.6 12.9 0 12 6.6 11.1 11.1 6.6 12 0Z" />
          </svg>
          <svg className="absolute top-[22%] left-[46%] w-5 h-5 animate-sparkle" viewBox="0 0 24 24" fill="#008cb2" fillOpacity="0.4">
            <path d="M12 0C12.9 6.6 17.4 11.1 24 12 17.4 12.9 12.9 17.4 12 24 11.1 17.4 6.6 12.9 0 12 6.6 11.1 11.1 6.6 12 0Z" />
          </svg>
        </div>

        <div className="max-w-content mx-auto px-6 lg:px-16 pt-32 pb-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
                style={{ background: "rgba(0,140,178,0.1)", color: "#008cb2" }}
              >
                {t.eyebrow}
              </div>

              <h1
                className="font-extrabold leading-none mb-6"
                style={{ fontSize: "clamp(48px, 7vw, 88px)", color: "#1A1A1A" }}
              >
                {t.heroTitle[0]}{" "}
                <span style={{ color: "#008cb2" }}>{t.heroTitle[1]}</span>{" "}
                {t.heroTitle[2]}
              </h1>

              <p className="text-lg font-light leading-relaxed mb-8 max-w-lg" style={{ color: "#6B6B6B" }}>
                {t.heroText}
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <a
                  href={localePath(lang, "zakazivanje")}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold text-white transition-all hover:-translate-y-0.5"
                  style={{ background: "#f9a11b", boxShadow: "0 4px 16px rgba(249,161,27,0.35)" }}
                >
                  {d.common.bookExam}
                  <ArrowRight size={16} />
                </a>
                <Link
                  href={localePath(lang, "usluge")}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold border-2 transition-all hover:-translate-y-0.5"
                  style={{ borderColor: "#008cb2", color: "#008cb2" }}
                >
                  {t.seeServices}
                </Link>
              </div>

              <div className="flex flex-wrap gap-4 text-sm" style={{ color: "#6B6B6B" }}>
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} style={{ color: "#008cb2" }} />
                  Hilandarska 10
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone size={14} style={{ color: "#008cb2" }} />
                  {d.common.phoneDisplay}
                </span>
                <span className="flex items-center gap-1.5">
                  <ParkingCircle size={14} style={{ color: "#008cb2" }} />
                  {d.common.guaranteedParking}
                </span>
              </div>
            </div>

            {/* Hero image + stats */}
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/planeta-plava.svg"
                alt=""
                aria-hidden
                className="absolute -top-8 -right-6 w-24 h-24 z-20 drop-shadow-lg animate-sparkle hidden sm:block"
              />
              <div
                className="relative rounded-2xl overflow-hidden aspect-[4/5]"
                style={{ boxShadow: "0 24px 60px rgba(0,140,178,0.25)" }}
              >
                <Image
                  src="/images/naslovna-1.webp"
                  alt={t.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div
                className="absolute -bottom-6 -left-6 hidden sm:grid grid-cols-2 gap-3 p-4 rounded-xl"
                style={{ background: "#fff", boxShadow: "0 12px 32px rgba(0,140,178,0.18)" }}
              >
                {[
                  { value: "10+", label: t.statYears },
                  { value: "5★", label: "Google" },
                ].map((s) => (
                  <div key={s.label} className="flex flex-col gap-0.5 px-3">
                    <span className="text-2xl font-extrabold" style={{ color: "#008cb2" }}>
                      {s.value}
                    </span>
                    <span className="text-xs font-medium" style={{ color: "#6B6B6B" }}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="py-24 relative overflow-hidden" style={{ background: "#fff" }}>
        <OrbitDecor className="top-[-160px] right-[-160px] w-[560px] h-[560px]" />
        <div className="max-w-content mx-auto px-6 lg:px-16 relative z-10">
          <div className="mb-12 reveal">
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#008cb2" }}>
              {t.servicesEyebrow}
            </span>
            <h2 className="text-4xl font-bold mt-2" style={{ color: "#1A1A1A" }}>
              {t.servicesTitle}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal">
            {t.featured.map((s, i) => (
              <div
                key={s.title}
                className="rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                style={{ background: "#EFF8FA", boxShadow: "var(--shadow-sm)" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={featuredIcons[i]} alt="" aria-hidden className="w-16 h-16 mb-4" />
                <h3 className="font-semibold text-base mb-2" style={{ color: "#1A1A1A" }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6B6B6B" }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href={localePath(lang, "usluge")}
              className="inline-flex items-center gap-2 font-semibold text-sm transition-colors hover:underline"
              style={{ color: "#008cb2" }}
            >
              {t.allServices}
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY HILDENT */}
      <section className="py-24" style={{ background: "#F0F8FA" }}>
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-16 items-stretch">
            {/* Image — full height */}
            <div
              className="relative rounded-2xl overflow-hidden min-h-[420px] lg:min-h-full order-1"
              style={{ boxShadow: "var(--shadow-lg)" }}
            >
              <Image
                src="/images/dr-igor-bratic.webp"
                alt={t.whyImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Text + checklist */}
            <div className="flex flex-col justify-center order-2">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#008cb2" }}>
                {t.whyEyebrow}
              </span>
              <h2 className="text-4xl font-bold mt-2 mb-6" style={{ color: "#1A1A1A" }}>
                {t.whyTitle[0]}<br />{t.whyTitle[1]}
              </h2>
              <p className="text-base leading-relaxed mb-6" style={{ color: "#6B6B6B" }}>
                {t.whyText}
              </p>
              <Link
                href={localePath(lang, "o-nama")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold text-white transition-all hover:-translate-y-0.5 self-start mb-8"
                style={{ background: "#008cb2" }}
              >
                {t.learnMore}
                <ArrowRight size={15} />
              </Link>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t.whyUs.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white"
                    style={{ boxShadow: "var(--shadow-sm)" }}
                  >
                    <CheckCircle size={18} className="mt-0.5 shrink-0" style={{ color: "#008cb2" }} />
                    <span className="text-sm font-medium" style={{ color: "#1A1A1A" }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TOPLINA / ZA CELU PORODICU */}
      <section className="py-24 relative overflow-hidden" style={{ background: "#fff" }}>
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Tekst */}
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#008cb2" }}>
                {t.familyEyebrow}
              </span>
              <h2 className="text-4xl font-bold mt-2 mb-6" style={{ color: "#1A1A1A" }}>
                {t.familyTitle[0]}<br />{t.familyTitle[1]}
              </h2>
              <p className="text-base leading-relaxed mb-6" style={{ color: "#6B6B6B" }}>
                {t.familyText}
              </p>
              <ul className="flex flex-col gap-3">
                {t.familyList.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-1 flex items-center justify-center w-5 h-5 rounded-full shrink-0"
                      style={{ background: "rgba(112,201,192,0.25)" }}
                    >
                      <CheckCircle size={14} style={{ color: "#008cb2" }} />
                    </span>
                    <span className="text-sm font-medium" style={{ color: "#2C2C2C" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Kolaž slika */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative rounded-3xl overflow-hidden aspect-[3/4]" style={{ boxShadow: "var(--shadow-md)" }}>
                  <Image src="/images/toplina-1.webp" alt={t.familyAlts[0]} fill sizes="(max-width:1024px) 50vw, 25vw" className="object-cover" />
                </div>
                <div className="relative rounded-3xl overflow-hidden aspect-[3/4] translate-y-8" style={{ boxShadow: "var(--shadow-md)" }}>
                  <Image src="/images/toplina-3.webp" alt={t.familyAlts[1]} fill sizes="(max-width:1024px) 50vw, 25vw" className="object-cover" />
                </div>
                <div className="relative rounded-3xl overflow-hidden aspect-[16/10] col-span-2 mt-4" style={{ boxShadow: "var(--shadow-md)" }}>
                  <Image src="/images/toplina-2.webp" alt={t.familyAlts[2]} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
                </div>
              </div>
              <svg className="absolute -top-4 -left-4 w-8 h-8 animate-sparkle" viewBox="0 0 24 24" fill="#f9a11b">
                <path d="M12 0C12.9 6.6 17.4 11.1 24 12 17.4 12.9 12.9 17.4 12 24 11.1 17.4 6.6 12.9 0 12 6.6 11.1 11.1 6.6 12 0Z" />
              </svg>
            </div>
          </div>

          {/* Dečiji ugao — Mali istraživači svemira */}
          <div
            className="mt-20 rounded-3xl overflow-hidden relative p-8 lg:p-14 reveal"
            style={{ background: "linear-gradient(120deg, #4b53a2 0%, #008cb2 100%)" }}
          >
            {/* orbita deko */}
            <svg className="absolute -right-16 -bottom-20 w-[380px] h-[380px] pointer-events-none" viewBox="0 0 400 400" fill="none" aria-hidden>
              <g stroke="#ffffff" strokeOpacity="0.18">
                <ellipse cx="200" cy="200" rx="185" ry="72" transform="rotate(-20 200 200)" strokeWidth="2" />
                <circle cx="200" cy="200" r="120" strokeWidth="2" strokeDasharray="3 12" />
              </g>
            </svg>
            <svg className="absolute top-8 right-10 w-7 h-7 animate-sparkle pointer-events-none" viewBox="0 0 24 24" fill="#f9a11b" aria-hidden>
              <path d="M12 0C12.9 6.6 17.4 11.1 24 12 17.4 12.9 12.9 17.4 12 24 11.1 17.4 6.6 12.9 0 12 6.6 11.1 11.1 6.6 12 0Z" />
            </svg>

            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/planeta-zuta.svg" alt="" aria-hidden className="w-28 h-28 shrink-0 drop-shadow-xl animate-sparkle" />
              <div className="text-center sm:text-left">
                <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#70c9c0" }}>
                  {t.kidsEyebrow}
                </span>
                <h3 className="text-3xl font-bold text-white mt-2 mb-3">{t.kidsTitle}</h3>
                <p className="text-base leading-relaxed max-w-2xl" style={{ color: "rgba(255,255,255,0.85)" }}>
                  {t.kidsText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS PREVIEW */}
      <section className="py-24 relative overflow-hidden" style={{ background: "#fff" }}>
        <OrbitDecor flip className="bottom-[-180px] left-[-160px] w-[540px] h-[540px]" />
        <div className="max-w-content mx-auto px-6 lg:px-16 relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12 reveal">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#008cb2" }}>
                {t.reviewsEyebrow}
              </span>
              <h2 className="text-4xl font-bold mt-2" style={{ color: "#1A1A1A" }}>
                {t.reviewsTitle}
              </h2>
            </div>
            <Link
              href={localePath(lang, "recenzije")}
              className="text-sm font-semibold flex items-center gap-1 hover:underline"
              style={{ color: "#008cb2" }}
            >
              {t.allReviews} <ArrowRight size={14} />
            </Link>
          </div>

          <ReviewsSlider lang={lang} t={d.reviewsSlider} />

          <div className="mt-8 flex justify-center">
            <a
              href="https://maps.app.goo.gl/5LHrN8GphyaGrJ6i6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
              style={{ color: "#008cb2" }}
            >
              {t.googleReviews}
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-20 relative overflow-hidden" style={{ background: "#008cb2" }}>
        <OrbitDecor tone="white" className="top-[-140px] right-[-120px] w-[440px] h-[440px]" />
        <OrbitDecor tone="white" flip className="bottom-[-160px] left-[-120px] w-[440px] h-[440px]" />
        <div className="max-w-content mx-auto px-6 lg:px-16 text-center relative z-10 reveal">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t.ctaTitle}
          </h2>
          <p className="text-base mb-8 max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.8)" }}>
            {t.ctaText}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={localePath(lang, "zakazivanje")}
              className="px-8 py-3.5 rounded-md font-semibold text-white transition-all hover:-translate-y-0.5"
              style={{ background: "#f9a11b", boxShadow: "0 4px 16px rgba(0,0,0,0.2)" }}
            >
              {d.common.bookOnline} →
            </a>
            <a
              href="tel:+381653223093"
              className="px-8 py-3.5 rounded-md font-semibold border-2 border-white text-white transition-all hover:bg-white hover:text-teal"
            >
              {d.common.callUs}
            </a>
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </>
  );
}
