import type { Metadata } from "next";
import OrbitDecor from "@/components/OrbitDecor";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import { blogPosts } from "@/data/blog-posts";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Tag } from "lucide-react";
import { getDictionary, getLang } from "@/lib/dictionaries";
import { alternatesFor, localePath, type Locale } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLang(params);
  const t = getDictionary(lang).blog;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternatesFor(lang, "blog"),
  };
}

function formatDate(dateStr: string, lang: Locale) {
  const d = new Date(dateStr);
  return d.toLocaleDateString(lang === "en" ? "en-GB" : "sr-RS", { day: "numeric", month: "long", year: "numeric" });
}

export default async function BlogPage({ params }: Props) {
  const lang = await getLang(params);
  const t = getDictionary(lang).blog;

  return (
    <>
      <SiteHeader lang={lang} page="blog" />

      {/* HERO */}
      <section
        className="pt-40 pb-24 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #F0F8FA 0%, #ffffff 70%)" }}
      >
        <OrbitDecor className="top-[-140px] right-[-140px] w-[560px] h-[560px]" />
        <div className="max-w-content mx-auto px-6 lg:px-16">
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
          <p className="text-lg font-light leading-relaxed max-w-2xl" style={{ color: "#6B6B6B" }}>
            {t.intro}
          </p>
        </div>
      </section>

      {/* POSTS */}
      <section className="py-16 pb-24" style={{ background: "#fff" }}>
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 group"
                style={{ background: "#fff", boxShadow: "var(--shadow-sm)", border: "1px solid #D4EBF0" }}
              >
                <div className="relative h-48 overflow-hidden" style={{ background: "#F0F8FA" }}>
                  <Image
                    src={post.image}
                    alt={post.title[lang]}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{ background: "rgba(0,140,178,0.1)", color: "#008cb2" }}
                    >
                      <Tag size={10} />
                      {post.category[lang]}
                    </span>
                    <span className="text-xs flex items-center gap-1" style={{ color: "#6B6B6B" }}>
                      <Clock size={10} />
                      {post.readTime} {t.minRead}
                    </span>
                  </div>

                  <h2 className="font-bold text-lg leading-snug mb-3 group-hover:text-teal transition-colors" style={{ color: "#1A1A1A" }}>
                    {post.title[lang]}
                  </h2>

                  <p className="text-sm leading-relaxed mb-4" style={{ color: "#6B6B6B" }}>
                    {post.excerpt[lang]}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs" style={{ color: "#6B6B6B" }}>
                      {formatDate(post.date, lang)}
                    </span>
                    <Link
                      href={localePath(lang, "blog", post.slug)}
                      className="inline-flex items-center gap-1 text-xs font-semibold transition-colors hover:underline"
                      style={{ color: "#008cb2" }}
                    >
                      {t.readMore}
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </>
  );
}
