import type { Dictionary } from "./sr";

// English texts. Must mirror the structure of sr.ts (TypeScript enforces it).

const en: Dictionary = {
  langName: "English",
  meta: {
    defaultTitle: "Dentist in Belgrade City Center (Stari Grad) – Hildent | Dr Igor Bratić",
    description:
      "Hildent – a dental clinic in Stari Grad, in the center of Belgrade (Hilandarska 10). Dental implants, Invisalign, cosmetic and general dentistry. Online booking, parking available.",
    keywords: [
      "dentist Belgrade",
      "dentist Belgrade city center",
      "dentist Stari Grad",
      "dental clinic Belgrade",
      "dental implants Belgrade",
      "Invisalign Belgrade",
      "cosmetic dentistry Belgrade",
      "Hildent",
      "Dr Igor Bratić",
    ],
    ogLocale: "en_US",
    ogTitle: "Dentist in Belgrade City Center – Hildent",
    ogDescription:
      "A dental clinic in the center of Belgrade (Hilandarska 10, Stari Grad). Dental implants, Invisalign, cosmetic and general dentistry.",
    twitterDescription: "A dental clinic in the center of Belgrade (Hilandarska 10, Stari Grad).",
    ogImageAlt: "Hildent dental clinic",
    businessName: "Hildent – Dental Clinic Dr Igor Bratić",
  },

  common: {
    phoneDisplay: "+381 65 32 23 093",
    bookExam: "Book an appointment",
    bookOnline: "Book online",
    bookShort: "Book",
    callShort: "Call",
    callUs: "Call us",
    guaranteedParking: "Parking available",
    addressCity: "Hilandarska 10, Belgrade",
    addressCenter: "Hilandarska 10, Belgrade (City Center)",
  },

  nav: {
    about: "About us",
    services: "Services",
    reviews: "Reviews",
    contact: "Contact",
    homeAria: "HilDent home",
    menuAria: "Menu",
    switchAria: "Change language",
  },

  footer: {
    tagline: "Dental clinic of Dr Igor Bratić. Modern dentistry in the center of Belgrade.",
    pages: "Pages",
    services: "Services",
    contact: "Contact",
    serviceLinks: ["Dental implants", "Invisalign", "Cosmetic dentistry", "Orthodontics", "Oral surgery"],
    hours: ["Mon–Fri: 9am–8pm", "Sat: 9am–3pm"],
    rights: "Hildent dental clinic. All rights reserved.",
    addressParking: "Hilandarska 10, Belgrade · Parking available",
  },

  home: {
    eyebrow: "Dental clinic · Belgrade",
    heroTitle: ["Your smile,", "our", "passion."],
    heroText:
      "A modern dental clinic in the heart of Belgrade. Complete dedication, the latest technology and a personal approach to every patient.",
    seeServices: "View services",
    heroImageAlt: "Dr Igor Bratić with his assistant at the Hildent clinic",
    statYears: "Years of experience",
    servicesEyebrow: "What we offer",
    servicesTitle: "Featured services",
    featured: [
      { title: "Dental implants", desc: "A permanent solution for missing teeth with Nobel, Straumann and Alpha implants." },
      { title: "Invisalign", desc: "Invisible aligners for a straight smile – no braces." },
      { title: "Cosmetic dentistry", desc: "Teeth whitening and veneers for a perfect, natural smile." },
      { title: "General dentistry", desc: "Check-ups, fillings, cleanings and root canal treatment." },
    ],
    allServices: "See all services and prices",
    whyEyebrow: "Why Hildent",
    whyTitle: ["Dentistry you", "can trust"],
    whyText:
      "Dr Igor Bratić and his team are dedicated to providing first-class dental care with state-of-the-art equipment and a personal approach to every patient.",
    whyImageAlt: "Dr Igor Bratić at the Hildent clinic",
    learnMore: "Learn more about us",
    whyUs: [
      "Modern diagnostics and equipment",
      "A personal approach to every patient",
      "A pleasant, relaxing atmosphere",
      "Transparent pricing",
      "Belgrade city center – parking available",
      "Online booking 24/7",
    ],
    familyEyebrow: "For the whole family",
    familyTitle: ["Warmth in every", "visit"],
    familyText:
      "From the first baby tooth to a smile that lasts a lifetime — patients of all ages are welcome. We believe good dentistry starts with feeling safe, so we create a calm, friendly atmosphere where both our youngest and oldest patients feel at home.",
    familyList: [
      "A gentle, patient approach to children and anxious patients",
      "A personal treatment plan for every family member",
      "Honest advice and clear prices — no surprises",
    ],
    familyAlts: [
      "A happy Hildent patient",
      "The smiling Hildent team",
      "Dr Igor Bratić and his team during a check-up",
    ],
    kidsEyebrow: "For our youngest patients",
    kidsTitle: "Little space explorers",
    kidsText:
      "Here, kids aren't afraid of the dental chair — we turn every check-up into a little space adventure on Planet HilDent. After each successful visit, our little explorer gets their own HilDent bravery sticker.",
    reviewsEyebrow: "Patient experiences",
    reviewsTitle: "What our patients say",
    allReviews: "All reviews",
    googleReviews: "See all reviews on Google",
    ctaTitle: "Your smile deserves attention",
    ctaText: "Book an appointment today and take the first step towards healthier teeth.",
  },

  about: {
    metaTitle: "About us – Dr Igor Bratić, dentist in Belgrade city center",
    metaDescription:
      "Meet Hildent — the dental clinic of Dr Igor Bratić in the center of Belgrade (Hilandarska 10, Stari Grad). Experience, modern equipment and a personal approach to every patient.",
    eyebrow: "Who we are",
    titleAccent: "Dentistry with heart",
    intro:
      "Hildent dental clinic was founded with one mission: to give every patient the level of care they would want for their own family. We are located in the center of Belgrade, at Hilandarska 10, so we are easy to reach for everyone.",
    heroImageAlt: "The Hildent team with a patient at the clinic",
    doctorEyebrow: "Your dentist",
    doctorRole: "Dental specialist",
    doctorImageAlt: "Dr Igor Bratić — dental specialist, Hildent Belgrade",
    doctorP1:
      "Dr Igor Bratić is an experienced dentist with many years of practice in general and cosmetic dentistry, dental implants and orthodontics.",
    doctorP2:
      "His philosophy is simple: listen to the patient, diagnose precisely and treat with care. Every patient gets his full attention and a treatment plan tailored to them.",
    doctorList: [
      "10+ years of clinical experience",
      "Continuous professional training",
      "Expert in dental implants and Invisalign",
      "A personal approach to every patient",
    ],
    teamEyebrow: "Our team",
    teamTitle: "The people behind the smiles",
    teamImageAlt: "The Hildent team — Dr Igor Bratić and his assistant with a patient",
    teamP1:
      "Behind every successful treatment is a dedicated team. At Hildent, a patient is never just a number — we greet everyone by name, with a smile and the attention they deserve.",
    teamP2:
      "Our assistants have years of experience in modern dentistry and support you from the moment you book until your treatment is complete.",
    valuesEyebrow: "Our philosophy",
    valuesTitle: "What guides us",
    values: [
      { title: "Precision", desc: "Every procedure is performed with the utmost care, using state-of-the-art equipment." },
      { title: "Transparency", desc: "We clearly explain every step of the treatment and its cost – no surprises." },
      { title: "Comfort", desc: "The clinic is designed to be a pleasant, relaxing space for every patient." },
      { title: "Continuity", desc: "We care for our patients long-term and build trust that lasts for years." },
    ],
    locationEyebrow: "Where to find us",
    locationTitle: "In the heart of Belgrade",
    locationText:
      "The clinic is located at Hilandarska 10, right in the center of Belgrade. It is easy to reach by public transport, and parking is available for those coming by car.",
    contactUs: "Contact us",
    ctaTitle: "Ready for your new smile",
    ctaText: "Book an appointment and see for yourself why our patients have trusted us for years.",
  },

  services: {
    metaTitle: "Services and prices – dentist in Belgrade city center",
    metaDescription:
      "Dental price list at Hildent (Hilandarska 10, Stari Grad, Belgrade): dental implants, Invisalign, prosthodontics, cosmetic and general dentistry, oral surgery. Transparent prices.",
    eyebrow: "Services and prices",
    title: ["Everything your", "teeth need"],
    intro:
      "From routine check-ups to complex surgical procedures – we provide complete dental care under one roof. Transparent pricing, no hidden costs.",
    priceNote: "Prices are indicative. The exact price is set at your examination.",
    heroImageAlt: "Cosmetic dentistry — choosing a tooth shade at Hildent, Stari Grad",
    ctaTitle: "Not sure what you need?",
    ctaText: "Book a consultation and Dr Bratić will recommend the best treatment plan for you.",
    ctaButton: "Book a consultation",
  },

  servicesList: {
    comingSoon: "Coming soon",
    count: { one: "service", few: "services", other: "services" },
    comingSoonBefore: "This service is coming soon. Follow our",
    comingSoonAfter: "for updates.",
    currency: "RSD",
  },

  reviews: {
    metaTitle: "Patient reviews – experiences at Hildent",
    metaDescription:
      "Patient experiences at Hildent dental clinic (Stari Grad, Belgrade). Read reviews about dental implants, Invisalign, cosmetic and general dentistry.",
    eyebrow: "Patient experiences",
    title: ["What our", "patients say"],
    heroImageAlt: "A happy patient after treatment at the Hildent clinic",
    googleReviews: "Google reviews",
    happyPatients: "50+ happy patients who have put their trust in us",
    ctaTitle: "Have you visited us?",
    ctaText: "Your opinion means a lot to us. Help others find us by leaving a review on Google.",
    ctaButton: "Leave a review on Google",
  },

  reviewsSlider: {
    prev: "Previous reviews",
    next: "Next reviews",
  },

  contact: {
    metaTitle: "Contact – Hilandarska 10, Stari Grad, Belgrade",
    metaDescription:
      "Contact Hildent: Hilandarska 10, Stari Grad, Belgrade. Phone +381 65 32 23 093, online booking 24/7, parking available. Mon–Fri 9am–8pm, Sat 9am–3pm.",
    eyebrow: "Get in touch",
    title: ["Contact", "us"],
    intro:
      "We're here for all your questions, consultations and appointments. The quickest way to book — give us a call or book online.",
    heroImageAlt: "Hildent clinic — the team at work",
    info: "Information",
    address: "Address",
    phone: "Phone",
    hours: "Opening hours",
    hoursValue: "Mon–Fri: 09:00–20:00 · Sat: 09:00–15:00",
    parking: "Parking",
    parkingValue: "Parking available near the clinic",
    ctaEyebrow: "Book an appointment",
    ctaTitle: "The quickest way to your smile",
    ctaText:
      "Book online in a few clicks — available 24/7 — or simply call us during opening hours. We reply quickly and will find a time that suits you.",
    ctaHours: "Opening hours: Mon–Fri 9am–8pm · Sat 9am–3pm",
  },

  booking: {
    metaTitle: "Book an appointment online",
    metaDescription:
      "Book a dental appointment online at Hildent (Hilandarska 10, Stari Grad, Belgrade). Choose a time that suits you — quick and easy.",
    eyebrow: "Online booking",
    title: "Book your appointment",
    introBefore:
      "Choose a service and a time that suits you — confirmation arrives instantly. If you prefer the phone, call us at",
    widgetTitle: "Online booking — Hildent",
    fallback: "Booking widget not loading? Call us directly:",
  },

  blog: {
    metaTitle: "Blog – dental tips",
    metaDescription: "Tips and news from Hildent dental clinic in the center of Belgrade.",
    eyebrow: "Tips and news",
    title: ["Clinic", "blog"],
    intro: "Stay up to date with the latest in dentistry and learn how to take the best care of your smile.",
    minRead: "min read",
    readMore: "Read more",
    back: "Back to blog",
    placeholder:
      "This text is a placeholder. The full article will be added in the next phase of the website. Each post will include detailed tips and useful information for patients.",
    questionsBefore: "If you have any questions, call us at",
    questionsAfter: "or book an appointment through our online system.",
  },

  notFound: {
    title: "Page not found",
    text: "The page you opened doesn't exist or has been moved.",
    home: "Back to home",
  },
};

export default en;
