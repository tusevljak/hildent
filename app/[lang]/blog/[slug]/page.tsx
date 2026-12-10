import type { Metadata } from "next";
import OrbitDecor from "@/components/OrbitDecor";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import { blogPosts } from "@/data/blog-posts";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clock, Tag } from "lucide-react";
import { notFound } from "next/navigation";
import { getDictionary, getLang } from "@/lib/dictionaries";
import { alternatesFor, localePath, type Locale } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLang(params);
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title[lang],
    description: post.excerpt[lang],
    alternates: alternatesFor(lang, "blog", slug),
  };
}

function formatDate(dateStr: string, lang: Locale) {
  const d = new Date(dateStr);
  return d.toLocaleDateString(lang === "en" ? "en-GB" : "sr-RS", { day: "numeric", month: "long", year: "numeric" });
}

export default async function BlogPostPage({ params }: Props) {
  const lang = await getLang(params);
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const d = getDictionary(lang);
  const t = d.blog;

  return (
    <>
      <SiteHeader lang={lang} page="blog" sub={slug} />

      <section
        className="pt-40 pb-16 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #F0F8FA 0%, #ffffff 70%)" }}
      >
        <OrbitDecor className="top-[-140px] right-[-140px] w-[560px] h-[560px]" />
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <Link
            href={localePath(lang, "blog")}
            className="inline-flex items-center gap-2 text-sm font-medium mb-8 hover:underline"
            style={{ color: "#008cb2" }}
          >
            <ArrowLeft size={15} />
            {t.back}
          </Link>

          <div className="flex items-center gap-3 mb-4">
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

          <h1
            className="font-extrabold leading-tight mb-4"
            style={{ fontSize: "clamp(32px, 5vw, 56px)", color: "#1A1A1A" }}
          >
            {post.title[lang]}
          </h1>
          <p className="text-sm mb-6" style={{ color: "#6B6B6B" }}>
            {formatDate(post.date, lang)} · Dr Igor Bratić
          </p>
        </div>
      </section>

      <section className="py-16" style={{ background: "#fff" }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-16">
          <div
            className="relative rounded-2xl overflow-hidden mb-10"
            style={{ aspectRatio: "16/9", boxShadow: "var(--shadow-md)" }}
          >
            <Image
              src={post.image}
              alt={post.title[lang]}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
            />
          </div>

          <p className="text-lg leading-relaxed mb-6" style={{ color: "#2C2C2C" }}>
            {post.excerpt[lang]}
          </p>
          <p className="text-base leading-relaxed mb-6" style={{ color: "#6B6B6B" }}>
            {t.placeholder}
          </p>
          <p className="text-base leading-relaxed" style={{ color: "#6B6B6B" }}>
            {t.questionsBefore}{" "}
            <a href="tel:+381653223093" className="font-medium hover:underline" style={{ color: "#008cb2" }}>
              {d.common.phoneDisplay}
            </a>{" "}
            {t.questionsAfter}
          </p>

          <div className="mt-12 pt-8" style={{ borderTop: "1px solid #D4EBF0" }}>
            <a
              href={localePath(lang, "zakazivanje")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold text-white transition-all hover:-translate-y-0.5"
              style={{ background: "#f9a11b" }}
            >
              {d.common.bookExam} →
            </a>
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </>
  );
}
