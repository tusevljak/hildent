import type { Locale } from "@/lib/i18n";

type T = Record<Locale, string>;

export interface BlogPost {
  slug: string;
  title: T;
  excerpt: T;
  date: string;
  category: T;
  readTime: number;
  image: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "kako-pravilno-prati-zube",
    title: {
      sr: "Kako pravilno prati zube? Saveti stomatologa",
      en: "How to brush your teeth properly: a dentist's advice",
    },
    excerpt: {
      sr: "Pranje zuba izgleda jednostavno, ali mnogi od nas to rade pogrešno. Saznajte koje greške pravimo i kako ih ispraviti za zdravije zube.",
      en: "Brushing looks simple, yet many of us do it wrong. Learn the most common mistakes and how to fix them for healthier teeth.",
    },
    date: "2025-01-15",
    category: { sr: "Prevencija", en: "Prevention" },
    readTime: 5,
    image: "/images/FUJI6481.jpg",
  },
  {
    slug: "invisalign-sta-je-i-za-koga",
    title: {
      sr: "Šta su Invisalign folije i za koga su namenjene?",
      en: "What are Invisalign aligners and who are they for?",
    },
    excerpt: {
      sr: "Nevidljive ortodontske folije revolucionisale su ispravljanje zuba. Saznajte da li su Invisalign folije pravo rešenje za vas.",
      en: "Invisible aligners have transformed teeth straightening. Find out whether Invisalign is the right choice for you.",
    },
    date: "2025-02-28",
    category: { sr: "Ortodoncija", en: "Orthodontics" },
    readTime: 7,
    image: "/images/FUJI6440.jpg",
  },
  {
    slug: "implantat-ili-krunica",
    title: {
      sr: "Implantat ili krunica – šta je pravo rešenje?",
      en: "Implant or crown – which is the right solution?",
    },
    excerpt: {
      sr: "Kada nedostaje zub, dve najčešće opcije su implantat i krunica na brušenom zubu. Poredimo prednosti i mane oba pristupa.",
      en: "When a tooth is missing, the two most common options are an implant or a crown on a prepared tooth. We compare the pros and cons of each.",
    },
    date: "2025-03-10",
    category: { sr: "Implantologija", en: "Implants" },
    readTime: 8,
    image: "/images/FUJI6402.jpg",
  },
];
