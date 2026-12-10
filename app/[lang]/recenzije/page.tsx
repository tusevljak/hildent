import type { Metadata } from "next";
import OrbitDecor from "@/components/OrbitDecor";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import ReviewsSlider from "@/components/ReviewsSlider";
import Image from "next/image";
import { Star, ExternalLink } from "lucide-react";
import { getDictionary, getLang } from "@/lib/dictionaries";
import { alternatesFor } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLang(params);
  const t = getDictionary(lang).reviews;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternatesFor(lang, "recenzije"),
  };
}

export default async function RecenzijePage({ params }: Props) {
  const lang = await getLang(params);
  const d = getDictionary(lang);
  const t = d.reviews;

  return (
    <>
      <SiteHeader lang={lang} page="recenzije" />

      {/* HERO */}
      <section
        className="pt-40 pb-24 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #F0F8FA 0%, #ffffff 70%)" }}
      >
        <OrbitDecor className="top-[-140px] right-[-140px] w-[560px] h-[560px]" />
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center mb-4">
            <div>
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
            </div>
            <div
              className="relative rounded-2xl overflow-hidden aspect-[4/5]"
              style={{ boxShadow: "var(--shadow-lg)" }}
            >
              <Image
                src="/images/recenzije-1.jpg"
                alt={t.heroImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Overall rating */}
          <div className="flex flex-wrap items-center gap-6">
            <div
              className="flex items-center gap-3 px-6 py-4 rounded-xl"
              style={{ background: "#fff", boxShadow: "var(--shadow-md)" }}
            >
              <span className="text-4xl font-extrabold" style={{ color: "#1A1A1A" }}>5.0</span>
              <div>
                <div className="flex gap-0.5 mb-1">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={16} fill="#f9a11b" style={{ color: "#f9a11b" }} />
                  ))}
                </div>
                <p className="text-xs font-medium" style={{ color: "#6B6B6B" }}>
                  {t.googleReviews}
                </p>
              </div>
            </div>
            <p className="text-base" style={{ color: "#6B6B6B" }}>
              {t.happyPatients}
            </p>
          </div>
        </div>
      </section>

      {/* REVIEWS GRID */}
      <section className="py-16 pb-24" style={{ background: "#fff" }}>
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <ReviewsSlider lang={lang} t={d.reviewsSlider} />
        </div>
      </section>

      {/* LEAVE REVIEW CTA */}
      <section className="py-20" style={{ background: "#F0F8FA" }}>
        <div className="max-w-content mx-auto px-6 lg:px-16 text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ color: "#1A1A1A" }}>
            {t.ctaTitle}
          </h2>
          <p className="text-base mb-8 max-w-lg mx-auto" style={{ color: "#6B6B6B" }}>
            {t.ctaText}
          </p>
          <a
            href="https://maps.app.goo.gl/5LHrN8GphyaGrJ6i6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md font-semibold text-white transition-all hover:-translate-y-0.5"
            style={{ background: "#008cb2" }}
          >
            {t.ctaButton}
            <ExternalLink size={15} />
          </a>
        </div>
      </section>

      <Footer lang={lang} />
    </>
  );
}
