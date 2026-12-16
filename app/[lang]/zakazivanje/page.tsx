import type { Metadata } from "next";
import Script from "next/script";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import OrbitDecor from "@/components/OrbitDecor";
import { Phone } from "lucide-react";
import { getDictionary, getLang } from "@/lib/dictionaries";
import { alternatesFor } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLang(params);
  const t = getDictionary(lang).booking;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternatesFor(lang, "zakazivanje"),
  };
}

const bookingScript = `
(function (C, A, L) { var p = function (a, ar) { a.q.push(ar); }; var d = C.document; C.Cal = C.Cal || function () { var cal = C.Cal; var ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { var api = function () { p(api, arguments); }; var namespace = ar[1]; api.q = api.q || []; if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else { p(cal, ar); } return; } p(cal, ar); };
})(window, "https://app.qbdent.rs/embed/embed.js", "init");
Cal("init", { origin: "https://app.qbdent.rs" });
Cal("inline", {
  elementOrSelector: "#qbdent-booker",
  calLink: "hildent/pregled",
  config: { layout: "month_view", theme: "light" }
});
Cal("ui", {
  theme: "light",
  hideEventTypeDetails: false,
  cssVarsPerTheme: { light: { "cal-brand": "#008cb2" } }
});
`;

export default async function ZakazivanjePage({ params }: Props) {
  const lang = await getLang(params);
  const d = getDictionary(lang);
  const t = d.booking;

  return (
    <>
      <SiteHeader lang={lang} page="zakazivanje" />
      {/* Skriva mobilnu traku "Pozovi / Zakaži" (vidi globals.css) */}
      <span data-no-mobile-cta hidden />

      {/* HERO */}
      <section
        className="pt-40 pb-16 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #F0F8FA 0%, #ffffff 70%)" }}
      >
        <OrbitDecor className="top-[-140px] right-[-140px] w-[560px] h-[560px]" />
        <div className="max-w-content mx-auto px-6 lg:px-16 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#008cb2" }}>
            {t.eyebrow}
          </span>
          <h1
            className="font-extrabold mt-2 mb-4 leading-tight"
            style={{ fontSize: "clamp(36px, 5vw, 60px)", color: "#1A1A1A" }}
          >
            {t.title}
          </h1>
          <p className="text-lg font-light leading-relaxed max-w-2xl mx-auto" style={{ color: "#6B6B6B" }}>
            {t.introBefore}{" "}
            <a href="tel:+381653223093" className="font-medium hover:underline" style={{ color: "#008cb2" }}>
              {d.common.phoneDisplay}
            </a>.
          </p>
        </div>
      </section>

      {/* BOOKING WIDGET */}
      <section className="pb-24" style={{ background: "#fff" }}>
        <div className="max-w-6xl mx-auto px-3 sm:px-6">
          <div
            className="rounded-2xl overflow-hidden p-1 sm:p-3"
            style={{ background: "#fff", boxShadow: "var(--shadow-md)", border: "1px solid #D4EBF0" }}
          >
            <div id="qbdent-booker" style={{ minHeight: 640, width: "100%" }} />
          </div>

          {/* Fallback */}
          <div className="mt-8 text-center">
            <p className="text-sm mb-3" style={{ color: "#6B6B6B" }}>
              {t.fallback}
            </p>
            <a
              href="tel:+381653223093"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold text-white transition-all hover:-translate-y-0.5"
              style={{ background: "#008cb2" }}
            >
              <Phone size={16} />
              {d.common.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <Footer lang={lang} />

      <Script id="qbdent-embed" strategy="afterInteractive">
        {bookingScript}
      </Script>
    </>
  );
}
