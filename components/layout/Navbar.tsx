"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { localePath, locales, type Locale, type RouteKey } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";

type Props = {
  lang: Locale;
  t: Dictionary["nav"] & { phoneDisplay: string; bookExam: string };
  /** Stranica na kojoj smo — da switcher vodi na istu stranicu na drugom jeziku. */
  page: RouteKey;
  sub?: string;
};

/** SR | EN pilula. Ide na istu stranicu na drugom jeziku (pun reload, jer se menja <html lang>). */
function LangSwitch({ lang, page, sub, label, compact = false }: {
  lang: Locale; page: RouteKey; sub?: string; label: string; compact?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center rounded-full p-0.5 shrink-0"
      style={{ border: "1.5px solid #D4EBF0", background: "rgba(255,255,255,0.85)" }}
    >
      {locales.map((l) => {
        const active = l === lang;
        return (
          <a
            key={l}
            href={localePath(l, page, sub)}
            hrefLang={l}
            lang={l}
            aria-current={active ? "true" : undefined}
            className={`${compact ? "px-2.5 py-1 text-[11px]" : "px-3 py-1 text-xs"} rounded-full font-semibold uppercase tracking-wide transition-colors`}
            style={active ? { background: "#008cb2", color: "#fff" } : { color: "#008cb2" }}
          >
            {l}
          </a>
        );
      })}
    </div>
  );
}

export default function Navbar({ lang, t, page, sub }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: localePath(lang, "o-nama"), label: t.about },
    { href: localePath(lang, "usluge"), label: t.services },
    { href: localePath(lang, "recenzije"), label: t.reviews },
    { href: localePath(lang, "kontakt"), label: t.contact },
  ];
  const bookingHref = localePath(lang, "zakazivanje");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #D4EBF0" : "none",
        boxShadow: scrolled ? "0 2px 16px rgba(0,140,178,0.08)" : "none",
      }}
    >
      <div
        className={`max-w-content mx-auto px-6 lg:px-16 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "h-20" : "h-36"
        }`}
      >
        {/* Logo — wordmark na vrhu, na scroll se pretapa u planeta-ikonicu */}
        <Link
          href={localePath(lang, "home")}
          aria-label={t.homeAria}
          className={`relative shrink-0 transition-all duration-500 ease-out ${
            scrolled ? "h-12 w-12" : "h-28 w-[210px]"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo.svg"
            alt="HilDent"
            className={`absolute inset-0 h-full w-auto object-contain object-left transition-all duration-500 ease-out ${
              scrolled ? "opacity-0 scale-90 pointer-events-none" : "opacity-100 scale-100"
            }`}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/planeta-plava.svg"
            alt="HilDent"
            className={`absolute inset-0 h-full w-full object-contain transition-all duration-500 ease-out ${
              scrolled ? "opacity-100 scale-100 delay-200" : "opacity-0 scale-50 pointer-events-none"
            }`}
          />

          {/* Roj zvezdica — prsne kad se logo "rastopi" */}
          {scrolled && (
            <div className="absolute inset-0 pointer-events-none" aria-hidden>
              {[
                { dx: "-54px", dy: "-16px", size: 16, delay: "0ms",  color: "#f9a11b" },
                { dx: "48px",  dy: "-28px", size: 12, delay: "40ms", color: "#008cb2" },
                { dx: "-36px", dy: "26px",  size: 13, delay: "80ms", color: "#f9a11b" },
                { dx: "60px",  dy: "14px",  size: 10, delay: "60ms", color: "#70c9c0" },
                { dx: "8px",   dy: "-40px", size: 14, delay: "20ms", color: "#008cb2" },
                { dx: "30px",  dy: "34px",  size: 11, delay: "100ms", color: "#f9a11b" },
              ].map((s, i) => (
                <svg
                  key={i}
                  className="sparkle-burst absolute left-1/2 top-1/2"
                  style={{
                    width: s.size,
                    height: s.size,
                    marginLeft: -s.size / 2,
                    marginTop: -s.size / 2,
                    ["--dx" as string]: s.dx,
                    ["--dy" as string]: s.dy,
                    animationDelay: s.delay,
                  }}
                  viewBox="0 0 24 24"
                  fill={s.color}
                >
                  <path d="M12 0C12.9 6.6 17.4 11.1 24 12 17.4 12.9 12.9 17.4 12 24 11.1 17.4 6.6 12.9 0 12 6.6 11.1 11.1 6.6 12 0Z" />
                </svg>
              ))}
            </div>
          )}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium whitespace-nowrap transition-colors duration-200 hover:text-teal"
              style={{ color: "#1A1A1A" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA + jezik */}
        <div className="hidden md:flex items-center gap-3 lg:gap-4">
          <LangSwitch lang={lang} page={page} sub={sub} label={t.switchAria} />
          <a
            href="tel:+381653223093"
            className="hidden lg:flex items-center gap-2 text-sm font-medium whitespace-nowrap"
            style={{ color: "#008cb2" }}
          >
            <Phone size={15} />
            {t.phoneDisplay}
          </a>
          <a
            href={bookingHref}
            className="px-5 py-2.5 rounded-md text-sm font-semibold text-white whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5"
            style={{ background: "#f9a11b" }}
          >
            {t.bookExam}
          </a>
        </div>

        {/* Mobilni: jezik uvek vidljiv + hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <LangSwitch lang={lang} page={page} sub={sub} label={t.switchAria} compact />
          <button
            className="p-2"
            onClick={() => setOpen(!open)}
            aria-label={t.menuAria}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-border px-6 py-6 flex flex-col gap-5">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-base font-medium text-dark hover:text-teal transition-colors"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={bookingHref}
            className="mt-2 px-5 py-3 rounded-md text-sm font-semibold text-white text-center"
            style={{ background: "#f9a11b" }}
          >
            {t.bookExam}
          </a>
        </div>
      )}
    </header>
  );
}
