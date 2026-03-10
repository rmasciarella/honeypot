export interface CollectionDefinition {
  slug: string;
  title: string;
  eyebrow: string;
  blurb: string;
  accent: string;
  spotlight: string;
}

export interface StorefrontProduct {
  handle: string;
  title: string;
  description: string;
  excerpt: string;
  priceCents: number;
  priceLabel: string;
  imageUrl: string | null;
  imageUrls: string[];
  productType: string;
  vendor: string;
  collectionSlugs: string[];
  primaryCollectionSlug: string;
}

export const storeInfo = {
  name: "Honeypot Las Vegas",
  announcement:
    "Hand-selected crystals, ritual pieces, and jewelry from the Las Vegas storefront.",
  heroTitle: "A jewel-box storefront for crystal work, ritual practice, and daily adornment.",
  heroSubtitle:
    "The original shop is charming but generic. This rebuild keeps the same inventory and metaphysical energy while turning the experience into something cinematic, clear, and premium.",
  welcomeHeading: "Welcome to our online shop!",
  welcomeCopy:
    "All material in the physical and online shop is hand selected. The inventory ranges from bracelets and carved stones to candles, herbs, books, ritual oils, and mystery boxes.",
  addressLines: ["1417 S. Main St", "Las Vegas, NV 89104"],
  hours: [
    "Sunday · 11 AM to 9 PM",
    "Mon, Tue & Wed · 11 AM to 7 PM",
    "Fri & Sat · 11 AM to 10 PM",
  ],
  instagramHandle: "@thehoneypotlv",
  logoImageUrl:
    "https://honeypotlasvegas.myshopify.com/cdn/shop/files/IMG_20201006_124711_281.jpg?v=1613597018",
} as const;

export const collectionDefinitions: CollectionDefinition[] = [
  {
    slug: "all",
    title: "Shop All",
    eyebrow: "Full Archive",
    blurb:
      "Every currently indexed category in one place, from stone carvings and spheres to herbs, candles, ritual oils, and jewelry.",
    accent:
      "linear-gradient(135deg, rgba(212,168,83,0.32) 0%, rgba(124,58,237,0.18) 100%)",
    spotlight: "Everything the store is carrying right now, without the menu maze.",
  },
  {
    slug: "bracelet",
    title: "Bracelets",
    eyebrow: "Wearable Energy",
    blurb:
      "Crystal bracelets chosen for daily wear, gifting, and layering. This is the only collection explicitly featured on the current Shopify homepage.",
    accent:
      "linear-gradient(135deg, rgba(124,58,237,0.36) 0%, rgba(249,168,212,0.18) 50%, rgba(212,168,83,0.14) 100%)",
    spotlight: "Amethyst, Amazonite, Rose Quartz, Carnelian, and layered stone combinations.",
  },
  {
    slug: "selenite",
    title: "Selenite",
    eyebrow: "Cleansing Stone",
    blurb:
      "Selenite bowls, hearts, charging plates, towers, and engraved ritual forms built around clarity, purification, and energetic reset.",
    accent:
      "linear-gradient(135deg, rgba(245,245,244,0.36) 0%, rgba(196,181,253,0.16) 100%)",
    spotlight: "The collection description centers clarity, purification, and energy cleansing.",
  },
  {
    slug: "onyx",
    title: "Onyx",
    eyebrow: "Protection Objects",
    blurb:
      "Carved onyx decor and sculptural pieces with a heavier, grounded presence: bells, candlestick holders, clouds, dolphins, hands, and more.",
    accent:
      "linear-gradient(135deg, rgba(68,64,60,0.42) 0%, rgba(212,168,83,0.14) 100%)",
    spotlight: "The store frames onyx around grounding, protection, and stability.",
  },
  {
    slug: "ritual-oils",
    title: "Ritual Oils",
    eyebrow: "Owner Bottled",
    blurb:
      "Hand-bottled ritual oils prepared in Las Vegas with a grapeseed base and full-moon charging. The existing store copy is one of the strongest category stories on the site.",
    accent:
      "linear-gradient(135deg, rgba(212,168,83,0.34) 0%, rgba(124,58,237,0.18) 100%)",
    spotlight: "A large catalog of intention-driven oils from Adam And Eve to Better Business.",
  },
  {
    slug: "herbs",
    title: "Herbs",
    eyebrow: "Apothecary Stock",
    blurb:
      "An extensive wall of dried herbs and roots, from alfalfa and angelica to bay leaf and ashwagandha, priced as accessible ritual staples.",
    accent:
      "linear-gradient(135deg, rgba(34,197,94,0.24) 0%, rgba(212,168,83,0.14) 100%)",
    spotlight: "One of the broadest collections on the site, with low-friction entry pricing.",
  },
  {
    slug: "free-form",
    title: "Free Form",
    eyebrow: "Statement Stones",
    blurb:
      "Large display-forward crystals with irregular sculptural silhouettes. The current assortment is a focused set of Bumblebee Jasper pieces.",
    accent:
      "linear-gradient(135deg, rgba(250,204,21,0.34) 0%, rgba(249,115,22,0.16) 100%)",
    spotlight: "A compact but high-impact collection with gallery-object energy.",
  },
  {
    slug: "spheres",
    title: "Spheres",
    eyebrow: "Orbital Forms",
    blurb:
      "Sphere-shaped crystals and mineral pairings, including Pyrite & Quartz, Grape Agate, and Bumblebee Jasper.",
    accent:
      "linear-gradient(135deg, rgba(59,130,246,0.26) 0%, rgba(124,58,237,0.18) 100%)",
    spotlight: "Visual emphasis on polished round forms and larger collectible stones.",
  },
  {
    slug: "towers",
    title: "Towers",
    eyebrow: "Vertical Energy",
    blurb:
      "Tower-cut crystals with a strong altar and display presence. The live assortment currently centers on Bumblebee Jasper.",
    accent:
      "linear-gradient(135deg, rgba(250,204,21,0.3) 0%, rgba(124,58,237,0.14) 100%)",
    spotlight: "A narrow but coherent category with strong silhouette-led merchandising.",
  },
  {
    slug: "books",
    title: "Books",
    eyebrow: "Reference Shelf",
    blurb:
      "Books on talismans, lunar astrology, crystal healing, mythology, self-care, and goddess-centered practice.",
    accent:
      "linear-gradient(135deg, rgba(148,163,184,0.26) 0%, rgba(212,168,83,0.12) 100%)",
    spotlight: "Educational merchandising that complements the product inventory.",
  },
  {
    slug: "candles",
    title: "Candles",
    eyebrow: "Intentional Flame",
    blurb:
      "Intention-labeled candles such as Achievement, Assurance, Balance, Clarity, Communication, Courage, and Energy.",
    accent:
      "linear-gradient(135deg, rgba(251,191,36,0.3) 0%, rgba(239,68,68,0.12) 100%)",
    spotlight: "The current catalog leans into named ritual outcomes rather than generic scent merchandising.",
  },
  {
    slug: "hearts",
    title: "Hearts",
    eyebrow: "Carved Tokens",
    blurb:
      "Heart-shaped crystal forms such as Dumortierite, Dumortierite Quartz, and Bumblebee Jasper.",
    accent:
      "linear-gradient(135deg, rgba(244,114,182,0.3) 0%, rgba(124,58,237,0.14) 100%)",
    spotlight: "Small collection, strong gifting story, and easy visual identity.",
  },
  {
    slug: "myster-boxes",
    title: "Mystery Boxes",
    eyebrow: "Curated Surprise",
    blurb:
      "A ladder of mystery boxes priced from $20 to $100, positioned around double-value merchandising.",
    accent:
      "linear-gradient(135deg, rgba(212,168,83,0.34) 0%, rgba(99,102,241,0.18) 100%)",
    spotlight: "The current copy leans hard into surprise and value.",
  },
];

export const collectionDefinitionMap = new Map(
  collectionDefinitions.map((collection) => [collection.slug, collection]),
);

export const featuredHomeHandles = [
  "amazonite-1",
  "amethyst-1",
  "amethyst-lapis",
  "carnelian",
  "evil-eye-hematite-obsidian-tiger-eye",
  "howlite",
  "jade-labradorite",
  "rose-quartz",
] as const;

export const categoryNavigation = collectionDefinitions.filter(
  (collection) => collection.slug !== "all",
);

export function getCollectionDefinition(slug: string) {
  return collectionDefinitionMap.get(slug);
}

