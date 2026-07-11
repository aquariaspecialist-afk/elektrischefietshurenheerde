import site from "../data/site.json";

const BASE = "https://elektrischefietshurenheerde.nl";
const abs = (p: string) => new URL(p, BASE).href;
const nextYear = `${new Date().getFullYear() + 1}-12-31`;

export function website() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE}/#website`,
    url: BASE,
    name: site.name,
    inLanguage: "nl",
    publisher: { "@id": `${BASE}/#org` },
  };
}

export function organization() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE}/#org`,
    name: site.name,
    url: BASE,
    logo: { "@type": "ImageObject", url: abs("/images/logo.png"), width: 512, height: 512 },
  };
}

export function localBusiness() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "BikeStore"],
    "@id": `${BASE}/#business`,
    name: site.name,
    url: BASE,
    image: abs("/images/og-default.png"),
    logo: abs("/images/logo.png"),
    description:
      "Betrouwbare fietsverhuur in Heerde, Wapenveld en Veessen. Goed onderhouden e-bikes, mountainbikes, tour- en moederfietsen, op te halen of te bezorgen in de omgeving.",
    priceRange: "€€",
    areaServed: [
      { "@type": "City", name: "Heerde" },
      { "@type": "City", name: "Wapenveld" },
      { "@type": "City", name: "Veessen" },
      { "@type": "City", name: "Vorchten" },
    ],
    address: { "@type": "PostalAddress", addressLocality: "Heerde", addressRegion: "Gelderland", addressCountry: "NL" },
  };
}

export function product(bike: any) {
  const url = abs(`/${bike.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: bike.name,
    image: [abs(`/images/bikes/${bike.slug}.webp`)],
    description: bike.short_desc,
    category: "Fietsverhuur",
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "EUR",
      price: String(bike.daily_rate),
      availability: "https://schema.org/InStock",
      businessFunction: "http://purl.org/goodrelations/v1#LeaseOut",
      priceValidUntil: nextYear,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: String(bike.daily_rate),
        priceCurrency: "EUR",
        unitText: "DAY",
      },
    },
  };
}

export function faqPage(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}
