"use client";

import { useState } from "react";
import { serviceCategories, type ServiceCategory } from "@/data/services";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";

type T = Dictionary["servicesList"];

function formatPrice(price: number, lang: Locale, t: T) {
  return price.toLocaleString(lang === "en" ? "en-US" : "sr-RS") + " " + t.currency;
}

/** "1 usluga / 4 usluge / 16 usluga", "1 service / 4 services" */
function countLabel(n: number, lang: Locale, t: T) {
  const form = new Intl.PluralRules(lang).select(n);
  return `${n} ${form === "one" ? t.count.one : form === "few" ? t.count.few : t.count.other}`;
}

function ServiceAccordion({ category, lang, t }: { category: ServiceCategory; lang: Locale; t: T }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="rounded-xl overflow-hidden transition-all duration-300"
      style={{
        background: "#fff",
        boxShadow: open ? "var(--shadow-md)" : "var(--shadow-sm)",
        border: open ? "1.5px solid #D4EBF0" : "1.5px solid transparent",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left transition-colors duration-200"
        style={{ background: open ? "#F0F8FA" : "transparent" }}
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <h3 className="font-semibold text-base" style={{ color: "#1A1A1A" }}>
              {category.title[lang]}
            </h3>
            {category.comingSoon && (
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded-full"
                style={{ background: "#f9a11b", color: "#fff" }}
              >
                {t.comingSoon}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0 ml-4">
          {!category.comingSoon && (
            <span className="text-xs font-medium hidden sm:block" style={{ color: "#6B6B6B" }}>
              {countLabel(category.items.length, lang, t)}
            </span>
          )}
          {open ? (
            <ChevronUp size={18} style={{ color: "#008cb2" }} />
          ) : (
            <ChevronDown size={18} style={{ color: "#6B6B6B" }} />
          )}
        </div>
      </button>

      {open && !category.comingSoon && (
        <div className="px-6 pb-6 pt-5">
          <p className="text-sm mb-5 pb-4" style={{ color: "#6B6B6B", borderBottom: "1px solid #D4EBF0" }}>
            {category.description[lang]}
          </p>
          <div className="flex flex-col divide-y" style={{ borderColor: "#D4EBF0" }}>
            {category.items.map((item) => (
              <div
                key={item.name.sr}
                className="flex items-center justify-between py-3 gap-4"
              >
                <span className="text-sm" style={{ color: "#2C2C2C" }}>
                  {item.name[lang]}
                </span>
                <span
                  className="text-sm font-semibold shrink-0"
                  style={{ color: "#008cb2" }}
                >
                  {formatPrice(item.price, lang, t)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {open && category.comingSoon && (
        <div className="px-6 pb-6 pt-5">
          <p className="text-sm" style={{ color: "#6B6B6B" }}>
            {t.comingSoonBefore}{" "}
            <a
              href="https://www.instagram.com/hildent10/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium hover:underline"
              style={{ color: "#008cb2" }}
            >
              Instagram
            </a>{" "}
            {t.comingSoonAfter}
          </p>
        </div>
      )}
    </div>
  );
}

export default function ServicesAccordionList({ lang, t }: { lang: Locale; t: T }) {
  return (
    <div className="flex flex-col gap-4">
      {serviceCategories.map((cat) => (
        <ServiceAccordion key={cat.id} category={cat} lang={lang} t={t} />
      ))}
    </div>
  );
}
