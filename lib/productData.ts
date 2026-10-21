export interface ProductCategoryItem {
  id: string;
  slug: string;
  name: string;
  description?: string;
  icon?: string;
  displayOrder: number;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  categoryName?: string;
  tag?: string;
  badge?: string;
  origin?: string;
  description: string;
  image: string;
  galleryImages?: string;
  inquiryMessage?: string;
  displayOrder?: number;
}

export const DEFAULT_PRODUCT_CATEGORIES: ProductCategoryItem[] = [
  {
    id: "cat-1",
    slug: "tea",
    name: "Pure Ceylon Tea",
    description: "Single-estate highland BOPF, silver tips, and artisanal black teas.",
    icon: "🍵",
    displayOrder: 1,
  },
  {
    id: "cat-2",
    slug: "spices",
    name: "Ceylon Spices & Cinnamon",
    description: "True cinnamon quills (Alba grade), black pepper, and cardamom.",
    icon: "🍂",
    displayOrder: 2,
  },
  {
    id: "cat-3",
    slug: "ayurveda",
    name: "Ayurveda & Wild Honey",
    description: "Raw wild bee honey, virgin King Coconut oil, and herbal preparations.",
    icon: "🍯",
    displayOrder: 3,
  },
  {
    id: "cat-4",
    slug: "gems",
    name: "Certified Gems & Jewelry",
    description: "Natural blue sapphires, star rubies, and handcrafted sterling silver.",
    icon: "💎",
    displayOrder: 4,
  },
  {
    id: "cat-5",
    slug: "crafts",
    name: "Handicrafts & Batik",
    description: "UNESCO Dumbara valley handloom tapestries and silk batiks.",
    icon: "🎨",
    displayOrder: 5,
  },
];

export const DEFAULT_PRODUCTS: ProductItem[] = [
  // --- Tea ---
  {
    id: "tea-1",
    slug: "nuwara-eliya-bopf-ceylon-tea",
    categorySlug: "tea",
    categoryName: "Pure Ceylon Tea",
    name: "Single-Estate Nuwara Eliya BOPF Ceylon Tea",
    tag: "Highland Harvest",
    badge: "Master Selection",
    origin: "Nuwara Eliya · 6,000 ft",
    description: "Delicate golden liquor with natural citrus undertones, hand-plucked at 6,000 ft elevation in the mist-shrouded Pedro tea valleys.",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&q=80",
    displayOrder: 1,
  },
  {
    id: "tea-2",
    slug: "imperial-silver-tips-white-tea",
    categorySlug: "tea",
    categoryName: "Pure Ceylon Tea",
    name: "Imperial Silver Tips White Tea",
    tag: "Adam's Peak Valley",
    badge: "Rare Reserve",
    origin: "Maskeliya Foothills",
    description: "Exclusively hand-picked velvet leaf buds dried naturally under filtered morning sun. Exceptionally low tannin and delicate floral aroma.",
    image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=800&q=80",
    displayOrder: 2,
  },
  {
    id: "tea-3",
    slug: "ruhuna-virgin-black-tea",
    categorySlug: "tea",
    categoryName: "Pure Ceylon Tea",
    name: "Ruhuna Low-Grown Virgin Black Tea",
    tag: "Sinharaja Buffer Zone",
    badge: "Full-Bodied",
    origin: "Deniyaya Rain Forest",
    description: "Sub-tropical forest soil produces a dark mahogany liquor with natural sweet honey-caramel undertones and heavy, rich body.",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80",
    displayOrder: 3,
  },

  // --- Spices ---
  {
    id: "spices-1",
    slug: "true-ceylon-organic-cinnamon-quills",
    categorySlug: "spices",
    categoryName: "Ceylon Spices & Cinnamon",
    name: "True Ceylon Organic Cinnamon Quills (Alba Grade)",
    tag: "Pure Cinnamomum Verum",
    badge: "Export Quality",
    origin: "Southern Coastal Belt",
    description: "Prized worldwide for ultra-low coumarin, sweet floral fragrance, and delicate paper-thin golden layers harvested in Mirissa organic groves.",
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=800&q=80",
    displayOrder: 4,
  },
  {
    id: "spices-2",
    slug: "matale-black-peppercorns-cardamom",
    categorySlug: "spices",
    categoryName: "Ceylon Spices & Cinnamon",
    name: "Matale Sun-Dried Black Peppercorns & Green Cardamom",
    tag: "Spice Belt Heartland",
    badge: "Single-Origin Purity",
    origin: "Matale Valley",
    description: "Single-origin bold black peppercorns packed with high piperine pungency, alongside plump, hand-sorted green cardamom pods.",
    image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=800&q=80",
    displayOrder: 5,
  },
  {
    id: "spices-3",
    slug: "sun-cured-cloves-turmeric",
    categorySlug: "spices",
    categoryName: "Ceylon Spices & Cinnamon",
    name: "Sun-Cured Whole Cloves & Golden Turmeric",
    tag: "Kandy Mountain Valley",
    badge: "100% Organic",
    origin: "Central Highlands",
    description: "Rich essential-oil cloves cured under tropical breezes, paired with high-curcumin golden turmeric grown by village agro-forestry farmers.",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800&q=80",
    displayOrder: 6,
  },

  // --- Ayurveda ---
  {
    id: "ayurveda-1",
    slug: "artisan-wild-bee-honey-spices",
    categorySlug: "ayurveda",
    categoryName: "Ayurveda & Wild Honey",
    name: "Artisan Wild Bee Honey & Spices Box",
    tag: "Sinharaja Rainforest",
    badge: "100% Raw & Organic",
    origin: "Sinharaja Biosphere",
    description: "Unfiltered forest blossom honey paired with whole black peppercorns, green cardamom, and sun-dried cloves from sustainable forest gardens.",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&q=80",
    displayOrder: 7,
  },
  {
    id: "ayurveda-2",
    slug: "king-coconut-hair-body-oil",
    categorySlug: "ayurveda",
    categoryName: "Ayurveda & Wild Honey",
    name: "Pure Extra Virgin King Coconut Hair & Body Oil",
    tag: "Coastal Groves Purity",
    badge: "Cold-Pressed",
    origin: "Negombo & Chilaw",
    description: "Cold-pressed from indigenous golden King Coconuts (Thembili). Rich in natural lauric acid, deeply hydrating without artificial fragrances.",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80",
    displayOrder: 8,
  },
  {
    id: "ayurveda-3",
    slug: "herbal-siddhalepa-balm-gift-set",
    categorySlug: "ayurveda",
    categoryName: "Ayurveda & Wild Honey",
    name: "Traditional Herbal Siddhalepa & Balm Gift Set",
    tag: "Ancient Ayurvedic Formula",
    badge: "Heritage Wellness",
    origin: "Sri Lanka Island-Wide",
    description: "Centuries-old botanical formulations using cinnamon, clove, and eucalyptus oils for soothing muscle relaxation and aromatic relief.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
    displayOrder: 9,
  },

  // --- Gems ---
  {
    id: "gems-1",
    slug: "blue-sapphire-gemstone-jewelry",
    categorySlug: "gems",
    categoryName: "Certified Gems & Jewelry",
    name: "Natural Blue Sapphire & Ceylon Gemstone Jewelry",
    tag: "Ratnapura · Certified",
    badge: "SLGJA Certified",
    origin: "City of Gems · Ratnapura",
    description: "Untreated cornflower blue sapphires, padparadscha, and star rubies ethically mined and set by hereditary Galle Fort master craftsmen.",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80",
    displayOrder: 10,
  },
  {
    id: "gems-2",
    slug: "rainbow-moonstone-silver-talisman",
    categorySlug: "gems",
    categoryName: "Certified Gems & Jewelry",
    name: "Ceylon Rainbow Moonstone & Silver Talisman",
    tag: "Meetiyagoda Mines",
    badge: "Handcrafted Silver",
    origin: "Meetiyagoda, Ambalangoda",
    description: "Famous blue-sheen adularescence moonstones set in 925 sterling silver, mined from the world's only known primary pegmatite vein.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80",
    displayOrder: 11,
  },

  // --- Crafts ---
  {
    id: "crafts-1",
    slug: "dumbara-valley-heritage-tapestry",
    categorySlug: "crafts",
    categoryName: "Handicrafts & Batik",
    name: "Handloom Dumbara Valley Heritage Wall Tapestry",
    tag: "UNESCO Intangible Heritage",
    badge: "Guild Certified",
    origin: "Dumbara Valley, Kandy",
    description: "Centuries-old geometric motifs woven entirely by hand on traditional village pit-looms, preserving ancient royal Kandyan techniques.",
    image: "https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?w=800&q=80",
    displayOrder: 12,
  },
  {
    id: "crafts-2",
    slug: "hand-dyed-silk-batik-sarong",
    categorySlug: "crafts",
    categoryName: "Handicrafts & Batik",
    name: "Artisan Hand-Dyed Silk Batik Sarong & Scarves",
    tag: "Galle Fort Atelier",
    badge: "Master Artisan",
    origin: "Galle Fort Craft Guild",
    description: "Individually hand-waxed and dyed using natural vegetable and pigment dyes, depicting traditional Sri Lankan ocean and jungle motifs.",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
    displayOrder: 13,
  },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

/**
 * Fetch all active product categories from backend API with fallback.
 */
export async function fetchActiveProductCategories(): Promise<ProductCategoryItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/product-categories`, {
      cache: "no-store",
    });
    if (!res.ok) return DEFAULT_PRODUCT_CATEGORIES;
    const json = await res.json();
    if (json.success && Array.isArray(json.data) && json.data.length > 0) {
      return json.data.map((c: any) => ({
        id: c.id,
        slug: c.slug || c.id,
        name: c.name,
        description: c.description,
        icon: c.icon || "📦",
        displayOrder: c.displayOrder || 1,
      }));
    }
    return DEFAULT_PRODUCT_CATEGORIES;
  } catch {
    return DEFAULT_PRODUCT_CATEGORIES;
  }
}

/**
 * Fetch active products from backend API with fallback.
 */
export async function fetchActiveProducts(categorySlug?: string): Promise<ProductItem[]> {
  try {
    const url = categorySlug && categorySlug !== "all"
      ? `${API_BASE}/api/v1/public/products?category=${encodeURIComponent(categorySlug)}`
      : `${API_BASE}/api/v1/public/products`;

    const res = await fetch(url, {
      cache: "no-store",
    });
    if (!res.ok) {
      return filterDefaultProducts(categorySlug);
    }
    const json = await res.json();
    if (json.success && Array.isArray(json.data) && json.data.length > 0) {
      return json.data.map((p: any) => ({
        id: p.id,
        slug: p.slug || p.id,
        name: p.name,
        categorySlug: p.categorySlug,
        categoryName: p.categoryName,
        tag: p.tag,
        badge: p.badge,
        origin: p.origin,
        description: p.description,
        image: p.imageUrl,
        galleryImages: p.galleryImages,
        inquiryMessage: p.inquiryMessage,
        displayOrder: p.displayOrder,
      }));
    }
    return filterDefaultProducts(categorySlug);
  } catch {
    return filterDefaultProducts(categorySlug);
  }
}

function filterDefaultProducts(categorySlug?: string): ProductItem[] {
  if (!categorySlug || categorySlug === "all") {
    return DEFAULT_PRODUCTS;
  }
  return DEFAULT_PRODUCTS.filter((p) => p.categorySlug.toLowerCase() === categorySlug.toLowerCase());
}
