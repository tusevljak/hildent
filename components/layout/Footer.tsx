import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";
import { localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  );
}

export default function Footer({ lang }: { lang: Locale }) {
  const d = getDictionary(lang);
  const t = d.footer;

  return (
    <footer style={{ background: "#EFF8FA", borderTop: "1px solid #CCE8EF" }}>
      <div className="max-w-content mx-auto px-6 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo.svg" alt="HilDent" className="h-28 md:h-36 w-auto mb-5" />
            <p className="text-sm leading-relaxed" style={{ color: "#6B6B6B" }}>
              {t.tagline}
            </p>
            <a
              href="https://www.instagram.com/hildent10/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium transition-colors"
              style={{ color: "#008cb2" }}
            >
              <InstagramIcon size={16} />
              @hildent10
            </a>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-xs mb-4 uppercase tracking-widest" style={{ color: "#008cb2" }}>
              {t.pages}
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { href: localePath(lang, "o-nama"), label: d.nav.about },
                { href: localePath(lang, "usluge"), label: d.nav.services },
                { href: localePath(lang, "recenzije"), label: d.nav.reviews },
                { href: localePath(lang, "kontakt"), label: d.nav.contact },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm transition-colors hover:text-teal"
                    style={{ color: "#2C2C2C" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-xs mb-4 uppercase tracking-widest" style={{ color: "#008cb2" }}>
              {t.services}
            </h4>
            <ul className="flex flex-col gap-3">
              {t.serviceLinks.map((s) => (
                <li key={s}>
                  <Link
                    href={localePath(lang, "usluge")}
                    className="text-sm transition-colors hover:text-teal"
                    style={{ color: "#2C2C2C" }}
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-xs mb-4 uppercase tracking-widest" style={{ color: "#008cb2" }}>
              {t.contact}
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2 text-sm" style={{ color: "#2C2C2C" }}>
                <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: "#008cb2" }} />
                {d.common.addressCity}
              </li>
              <li>
                <a href="tel:+381653223093" className="flex items-center gap-2 text-sm transition-colors hover:text-teal" style={{ color: "#2C2C2C" }}>
                  <Phone size={15} style={{ color: "#008cb2" }} />
                  +381 65 32 23 093
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm" style={{ color: "#2C2C2C" }}>
                <Clock size={15} className="mt-0.5 shrink-0" style={{ color: "#008cb2" }} />
                <span>{t.hours[0]}<br />{t.hours[1]}</span>
              </li>
            </ul>
            <a
              href={localePath(lang, "zakazivanje")}
              className="mt-6 inline-block px-5 py-2.5 rounded-md text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
              style={{ background: "#f9a11b", boxShadow: "0 4px 16px rgba(249,161,27,0.28)" }}
            >
              {d.common.bookOnline} →
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderTop: "1px solid #CCE8EF" }}>
          <p className="text-xs" style={{ color: "#6B6B6B" }}>
            © {new Date().getFullYear()} {t.rights}
          </p>
          <p className="text-xs flex items-center gap-1.5" style={{ color: "#6B6B6B" }}>
            <span>{t.addressParking}</span>
            <span aria-hidden>·</span>
            <span>
              Made by{" "}
              <a
                href="https://ivantusevljak.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:underline"
                style={{ color: "#008cb2" }}
              >
                Studio IT
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
