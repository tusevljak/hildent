import type { Locale } from "@/lib/i18n";

type T = Record<Locale, string>;

export interface ServiceItem {
  name: T;
  price: number;
}

export interface ServiceCategory {
  id: string;
  title: T;
  icon: string;
  description: T;
  comingSoon?: boolean;
  items: ServiceItem[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "endodoncija",
    title: { sr: "Bolesti zuba i endodoncija", en: "Restorative dentistry & endodontics" },
    icon: "Zap",
    description: {
      sr: "Lečenje karijesa, endodontski tretmani i beljenje zuba.",
      en: "Cavity treatment, root canal therapy and teeth whitening.",
    },
    items: [
      { name: { sr: "Kompozitni ispun (prva klasa, peta klasa)", en: "Composite filling (Class I, Class V)" }, price: 4000 },
      { name: { sr: "Kompozitna nadogradnja (tropovršinska, druga klasa)", en: "Composite build-up (three-surface, Class II)" }, price: 5000 },
      { name: { sr: "Faseta od kompozitne plombe", en: "Composite veneer" }, price: 8000 },
      { name: { sr: "Pre endo build up", en: "Pre-endodontic build-up" }, price: 3000 },
      { name: { sr: "Terapija dubokog karijesa", en: "Deep cavity treatment" }, price: 3000 },
      { name: { sr: "Prva pomoć kod dentalgija (zubobolja)", en: "Emergency toothache relief" }, price: 3000 },
      { name: { sr: "Mortalna ekstirpacija bočnih zuba", en: "Pulp extirpation, back teeth" }, price: 3000 },
      { name: { sr: "Lečenje gangrene po seansi", en: "Pulp gangrene treatment (per session)" }, price: 3000 },
      { name: { sr: "Endodontsko lečenje jednokorenih zuba", en: "Root canal treatment, single-rooted tooth" }, price: 5000 },
      { name: { sr: "Endodontsko lečenje dvokorenih zuba", en: "Root canal treatment, two-rooted tooth" }, price: 7000 },
      { name: { sr: "Endodontsko lečenje trokorenih zuba", en: "Root canal treatment, three-rooted tooth" }, price: 9000 },
      { name: { sr: "Revizija starog punjenja po kanalu", en: "Root canal retreatment (per canal)" }, price: 5000 },
      { name: { sr: "Izlivanje devitalizovanog zuba po seansi", en: "Non-vital tooth treatment (per session)" }, price: 4000 },
      { name: { sr: "Beljenje zuba obe vilice", en: "Teeth whitening, both arches" }, price: 15000 },
      { name: { sr: "Silikonske folije za beljenje/zaštitu/bruksizam", en: "Silicone trays for whitening / protection / bruxism" }, price: 6000 },
      { name: { sr: "Specijalistički pregled", en: "Specialist examination" }, price: 3000 },
    ],
  },
  {
    id: "decija",
    title: { sr: "Dečija i preventivna stomatologija", en: "Pediatric & preventive dentistry" },
    icon: "Heart",
    description: {
      sr: "Nežna briga o dečijim zubima i prevencija karijesa.",
      en: "Gentle care for children's teeth and cavity prevention.",
    },
    items: [
      { name: { sr: "Zalivanje fisura po zubu", en: "Fissure sealing (per tooth)" }, price: 3000 },
      { name: { sr: "Aplikacija mumifikacione paste + ZOE + cement plomba", en: "Mummifying paste + ZOE + cement filling" }, price: 3000 },
      { name: { sr: "Vađenje mlečnog zuba", en: "Baby tooth extraction" }, price: 3000 },
      { name: { sr: "Prva pomoć kod frakture zuba", en: "Emergency care for a broken tooth" }, price: 2000 },
      { name: { sr: "Uklanjanje mekih/čvrstih naslaga", en: "Plaque and tartar removal" }, price: 3000 },
      { name: { sr: "Fluorizacija zuba", en: "Fluoride treatment" }, price: 3000 },
      { name: { sr: "Plomba na mlečnim zubima (GJC)", en: "Baby tooth filling (GIC)" }, price: 3000 },
    ],
  },
  {
    id: "parodontologija",
    title: { sr: "Parodontologija i oralna medicina", en: "Periodontics & oral medicine" },
    icon: "Shield",
    description: {
      sr: "Lečenje desni, uklanjanje kamenca i kiretaže.",
      en: "Gum treatment, tartar removal and curettage.",
    },
    items: [
      { name: { sr: "Ultrazvučno uklanjanje kamenca i mekih naslaga", en: "Ultrasonic scaling (tartar and plaque removal)" }, price: 3500 },
      { name: { sr: "Obrada paradontalnog džepa i aplikacija leka", en: "Periodontal pocket treatment with medication" }, price: 3000 },
      { name: { sr: "Sanacija parodontalnog apscesa", en: "Periodontal abscess treatment" }, price: 3000 },
      { name: { sr: "Peskiranje zuba", en: "Air polishing" }, price: 3500 },
      { name: { sr: "Kiretaža zuba po vilici", en: "Deep curettage (per arch)" }, price: 9000 },
      { name: { sr: "Fluorizacija zuba", en: "Fluoride treatment" }, price: 3000 },
    ],
  },
  {
    id: "hirurgija",
    title: { sr: "Oralna hirurgija", en: "Oral surgery" },
    icon: "Scissors",
    description: {
      sr: "Vađenje zuba, hirurški zahvati, apikotomija, cistektomija.",
      en: "Tooth extractions, surgical procedures, apicoectomy, cystectomy.",
    },
    items: [
      { name: { sr: "Rutinsko vađenje zuba (paradontopatični)", en: "Simple extraction (loose, gum-disease tooth)" }, price: 3000 },
      { name: { sr: "Rutinsko vađenje zuba", en: "Simple tooth extraction" }, price: 4000 },
      { name: { sr: "Incizija apscesa sa aplikacijom jodoform štrajfne", en: "Abscess incision with iodoform gauze drain" }, price: 3000 },
      { name: { sr: "Lečenje alveolita posle vađenja zuba", en: "Dry socket treatment after extraction" }, price: 4000 },
      { name: { sr: "Komplikovano vađenje jednokorenih zuba", en: "Complicated extraction, single-rooted tooth" }, price: 4000 },
      { name: { sr: "Komplikovano vađenje višekorenih zuba", en: "Complicated extraction, multi-rooted tooth" }, price: 7000 },
      { name: { sr: "Hirurško vađenje zuba", en: "Surgical tooth extraction" }, price: 14000 },
      { name: { sr: "Hirurško zatvaranje sinusa", en: "Surgical sinus closure" }, price: 15000 },
      { name: { sr: "Apikotomija (po zubu)", en: "Apicoectomy (per tooth)" }, price: 14000 },
      { name: { sr: "Cistektomija (po zubu)", en: "Cystectomy (per tooth)" }, price: 14000 },
      { name: { sr: "Režanj operacija (po zubu)", en: "Flap surgery (per tooth)" }, price: 6000 },
      { name: { sr: "Hirurško oslobađanje zuba", en: "Surgical exposure of an impacted tooth" }, price: 15000 },
      { name: { sr: "Frenektomija", en: "Frenectomy" }, price: 7000 },
      { name: { sr: "Gingivektomija", en: "Gingivectomy" }, price: 5000 },
    ],
  },
  {
    id: "implantologija",
    title: { sr: "Implantologija", en: "Dental implants" },
    icon: "Star",
    description: {
      sr: "Ugradnja premium implantata vodećih svetskih brendova.",
      en: "Premium implants from the world's leading brands.",
    },
    items: [
      { name: { sr: "Ugradnja Nobel implantata", en: "Nobel implant placement" }, price: 80000 },
      { name: { sr: "Ugradnja Alpha implantata", en: "Alpha implant placement" }, price: 75000 },
      { name: { sr: "Ugradnja Straumann implantata", en: "Straumann implant placement" }, price: 80000 },
      { name: { sr: "Sinus lift", en: "Sinus lift" }, price: 95000 },
    ],
  },
  {
    id: "protetika",
    title: { sr: "Stomatološka protetika", en: "Prosthodontics" },
    icon: "Award",
    description: {
      sr: "Krunice, mostovi, proteze i viniri za savršen osmeh.",
      en: "Crowns, bridges, dentures and veneers for a perfect smile.",
    },
    items: [
      { name: { sr: "Privremena krunica (CAD/CAM)", en: "Temporary crown (CAD/CAM)" }, price: 3000 },
      { name: { sr: "Uklanjanje stare krunice", en: "Removal of an old crown" }, price: 2000 },
      { name: { sr: "Cementiranje stare krunice", en: "Re-cementing an old crown" }, price: 3000 },
      { name: { sr: "Metalo-keramička krunica", en: "Porcelain-fused-to-metal crown" }, price: 14000 },
      { name: { sr: "Bezmetalna krunica", en: "Metal-free (all-ceramic) crown" }, price: 22000 },
      { name: { sr: "Livena nadogradnja na jednokorenom zubu", en: "Cast post and core, single-rooted tooth" }, price: 4000 },
      { name: { sr: "Livena nadogradnja na višekorenom zubu", en: "Cast post and core, multi-rooted tooth" }, price: 6000 },
      { name: { sr: "Fiberglas nadogradnja", en: "Fiberglass post" }, price: 6000 },
      { name: { sr: "Imedijantna proteza", en: "Immediate denture" }, price: 28000 },
      { name: { sr: "Parcijalna akrilatna proteza", en: "Partial acrylic denture" }, price: 30000 },
      { name: { sr: "Totalna akrilatna proteza", en: "Complete acrylic denture" }, price: 36000 },
      { name: { sr: "Totalna proteza sa metalnom bazom", en: "Complete denture with metal base" }, price: 40000 },
      { name: { sr: "Skeletirana parcijalna proteza - Vizil", en: "Cast metal partial denture – Vizil" }, price: 50000 },
      { name: { sr: "Biodentaplast proteza (Bredent)", en: "Biodentaplast denture (Bredent)" }, price: 50000 },
      { name: { sr: "Direktno podlaganje proteze", en: "Direct denture reline" }, price: 5000 },
      { name: { sr: "Indirektno podlaganje proteze", en: "Indirect (lab) denture reline" }, price: 9000 },
      { name: { sr: "Keramička faseta (vinir)", en: "Ceramic veneer" }, price: 25000 },
    ],
  },
  {
    id: "protetika-implanti",
    title: { sr: "Protetika na implantima", en: "Implant prosthetics" },
    icon: "Layers",
    description: {
      sr: "Nadogradnje i krunice na implantima svih sistema.",
      en: "Abutments and crowns on implants of all systems.",
    },
    items: [
      { name: { sr: "Hibridni rad na 4 implantata - Co-Cr frame", en: "Hybrid prosthesis on 4 implants – Co-Cr frame" }, price: 300000 },
      { name: { sr: "Hibridni rad na 4 implantata - BioHPP frame", en: "Hybrid prosthesis on 4 implants – BioHPP frame" }, price: 360000 },
      { name: { sr: "M-K krunica na Alpha Bio implantu", en: "PFM crown on an Alpha Bio implant" }, price: 24000 },
      { name: { sr: "M-K krunica na Straumann implantu", en: "PFM crown on a Straumann implant" }, price: 30000 },
      { name: { sr: "M-K krunica na Nobel implantu", en: "PFM crown on a Nobel implant" }, price: 30000 },
      { name: { sr: "Bezmetalna krunica na Alpha Bio implantu", en: "Metal-free crown on an Alpha Bio implant" }, price: 36000 },
      { name: { sr: "Bezmetalna krunica na Straumann implantu", en: "Metal-free crown on a Straumann implant" }, price: 42000 },
      { name: { sr: "Bezmetalna krunica na Nobel implantu", en: "Metal-free crown on a Nobel implant" }, price: 42000 },
    ],
  },
  {
    id: "ortodoncija",
    title: { sr: "Ortopedija vilica", en: "Orthodontics" },
    icon: "AlignCenter",
    description: {
      sr: "Fiksni i mobilni ortodontski aparati za ravne zube.",
      en: "Fixed and removable braces for straight teeth.",
    },
    items: [
      { name: { sr: "Pokretni aparati (po vilici)", en: "Removable appliance (per arch)" }, price: 36000 },
      { name: { sr: "Bimaksilarni aparat (obe vilice)", en: "Bimaxillary appliance (both arches)" }, price: 50000 },
      { name: { sr: "Fiksni aparat sa metalnim bravicama", en: "Fixed braces with metal brackets" }, price: 84000 },
      { name: { sr: "Fiksni aparat sa estetskim bravicama", en: "Fixed braces with clear (aesthetic) brackets" }, price: 96000 },
      { name: { sr: "Retenciona folija", en: "Clear retainer" }, price: 8000 },
    ],
  },
  {
    id: "invisalign",
    title: { sr: "Invisalign", en: "Invisalign" },
    icon: "Smile",
    description: {
      sr: "Nevidljive folije za ispravljanje zuba – moderan pristup ortodonciji.",
      en: "Invisible aligners for straightening teeth – a modern approach to orthodontics.",
    },
    items: [
      { name: { sr: "Invisalign do 7 folija", en: "Invisalign, up to 7 aligners" }, price: 240000 },
      { name: { sr: "Invisalign do 14 folija", en: "Invisalign, up to 14 aligners" }, price: 340000 },
      { name: { sr: "Invisalign do 20 folija", en: "Invisalign, up to 20 aligners" }, price: 480000 },
      { name: { sr: "Invisalign 21+ folija", en: "Invisalign, 21+ aligners" }, price: 600000 },
    ],
  },
  {
    id: "estetska",
    title: { sr: "Anti Aging / Estetska medicina", en: "Anti-aging / Aesthetic medicine" },
    icon: "Sparkles",
    description: {
      sr: "Estetski tretmani lica i anti-aging procedure.",
      en: "Facial aesthetic treatments and anti-aging procedures.",
    },
    comingSoon: true,
    items: [],
  },
];
