import type { Metadata } from "next";
import { Fira_Sans } from "next/font/google";
import "../globals.css";
import MobileCTA from "@/components/layout/MobileCTA";
import ScrollReveal from "@/components/ScrollReveal";
import { getDictionary, getLang } from "@/lib/dictionaries";
import { alternatesFor, locales } from "@/lib/i18n";

const firaSans = Fira_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-fira",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Samo sr i en; sve ostalo je 404.
export const dynamicParams = false;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLang(params);
  const t = getDictionary(lang).meta;
  return {
    metadataBase: new URL("https://hildent.rs"),
    title: { default: t.defaultTitle, template: "%s · Hildent" },
    description: t.description,
    keywords: t.keywords,
    alternates: alternatesFor(lang, "home"),
    openGraph: {
      type: "website",
      locale: t.ogLocale,
      url: alternatesFor(lang, "home").canonical,
      siteName: "Hildent",
      title: t.ogTitle,
      description: t.ogDescription,
      images: [{ url: "/images/naslovna-1.jpg", width: 1200, height: 630, alt: t.ogImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.ogTitle,
      description: t.twitterDescription,
      images: ["/images/naslovna-1.jpg"],
    },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const lang = await getLang(params);
  const t = getDictionary(lang);

  const localBusinessLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: t.meta.businessName,
    image: "https://hildent.rs/images/naslovna-1.jpg",
    url: "https://hildent.rs",
    telephone: "+381653223093",
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Hilandarska 10",
      addressLocality: "Beograd",
      addressRegion: "Stari Grad",
      postalCode: "11000",
      addressCountry: "RS",
    },
    geo: { "@type": "GeoCoordinates", latitude: 44.8186, longitude: 20.4685 },
    areaServed: ["Stari Grad", "Centar", "Beograd"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "15:00",
      },
    ],
    sameAs: ["https://www.instagram.com/hildent10/"],
  };

  return (
    <html lang={lang} className={firaSans.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessLd) }}
        />
        {children}
        <MobileCTA lang={lang} t={t.common} />
        <ScrollReveal />
      </body>
    </html>
  );
}
