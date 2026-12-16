/**
 * Product Data & Taxonomy Definitions for Rainbow Art & Craft
 */

export const BESTSELLER_FALLBACK_PRODUCTS = [
  {
    id: "prod-macrame-wall-hanging",
    slug: "handwoven-macrame-wall-hanging",
    name: "Handwoven Macrame Wall Hanging",
    price: 899,
    originalPrice: 1299,
    rating: 4.9,
    reviewsCount: 14,
    category: "handmade-decor",
    categoryName: "Home Decor",
    images: [
      "https://ik.imagekit.io/rainbowartz/Rainbow/Sunlit%20Boho%20Craft%20Decor%20Banner.webp?updatedAt=1792652327727",
    ],
    inStock: true,
    isBestseller: true,
    isNew: false,
    description: "Intricately handwoven bohemian macrame wall tapestry made with 100% natural organic cotton cord on a rustic wooden dowel."
  },
  {
    id: "prod-terracotta-planters",
    slug: "terracotta-painted-planter-set-of-2",
    name: "Terracotta Painted Planter (Set of 2)",
    price: 599,
    originalPrice: 799,
    rating: 4.8,
    reviewsCount: 59,
    category: "handmade-decor",
    categoryName: "Table Decor",
    images: [
      "https://ik.imagekit.io/rainbowartz/Rainbow/Golden%20Hands,%20Painted%20Pot.webp?updatedAt=1792652325323",
    ],
    inStock: true,
    isBestseller: true,
    isNew: false,
    description: "Vibrantly hand-painted earthenware planters crafted by traditional rural potters. Sealed with water-resistant eco lacquer."
  },
  {
    id: "prod-wooden-photo-frame",
    slug: "handmade-wooden-photo-frame",
    name: "Handmade Wooden Photo Frame",
    price: 699,
    originalPrice: 999,
    rating: 4.7,
    reviewsCount: 74,
    category: "home-living",
    categoryName: "Home & Living",
    images: [
      "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Floral%20Gift%20Box%20Still%20Life.webp?updatedAt=1792652325552",
    ],
    inStock: true,
    isBestseller: true,
    isNew: false,
    description: "Rustic reclaimed wood photo frame featuring hand-carved floral filigree and distressed vintage finish."
  },
  {
    id: "prod-resin-art-clock",
    slug: "resin-art-wall-clock",
    name: "Resin Art Wall Clock",
    price: 1299,
    originalPrice: 1899,
    rating: 4.9,
    reviewsCount: 105,
    category: "wall-art",
    categoryName: "Wall Art",
    images: [
      "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Diwali%20De%CC%81cor%20Showcase.webp?updatedAt=1792652328120",
    ],
    inStock: true,
    isBestseller: true,
    isNew: true,
    description: "Ocean marble resin wall clock with silent quartz movement and gleaming golden brass hands."
  },
  {
    id: "prod-handpainted-keychain",
    slug: "hand-painted-keychain-custom",
    name: "Hand-painted Keychain (Custom)",
    price: 199,
    originalPrice: 299,
    rating: 5.0,
    reviewsCount: 35,
    category: "gifts",
    categoryName: "Personalized Gifts",
    images: [
      "https://ik.imagekit.io/rainbowartz/Rainbow/Festive%20Diwali%20Diyas%20and%20Marigolds.webp?updatedAt=1792652325513",
    ],
    inStock: true,
    isBestseller: true,
    isNew: false,
    description: "Charming round wooden keychain with custom calligraphy name painting and waterproof gloss coating."
  }
];

export const PRODUCTS = BESTSELLER_FALLBACK_PRODUCTS;

// Handmade Category Metadata
export const CATEGORY_META = {
  "handmade-decor": {
    name: "Handmade Decor",
    description: "Bohemian wall hangings, planters, lamps and cozy artisanal accents.",
    banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Sunlit%20Boho%20Craft%20Decor%20Banner.webp?updatedAt=1792652327727",
  },
  "wall-art": {
    name: "Wall Art & Hangings",
    description: "Handcrafted canvas paintings, resin clocks, and feathered dreamcatchers.",
    banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Diwali%20De%CC%81cor%20Showcase.webp?updatedAt=1792652328120",
  },
  "home-living": {
    name: "Home & Living",
    description: "Carved wooden frames, rustic tableware, and ambient living decor.",
    banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Floral%20Gift%20Box%20Still%20Life.webp?updatedAt=1792652325552",
  },
  "gifts": {
    name: "Handcrafted Gifts",
    description: "Thoughtful personalized gifts, hampers, and custom painted tokens.",
    banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Floral%20Gift%20Box%20Still%20Life.webp?updatedAt=1792652325552",
  },
  "festive-collection": {
    name: "Festive Collection",
    description: "Festive diyas, marigold decor, brass lamps and celebratory handicraft.",
    banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Festive%20Diwali%20Diyas%20and%20Marigolds.webp?updatedAt=1792652325513",
  },
  "custom-orders": {
    name: "Custom Orders",
    description: "Customized keychains, name plaques, and handcrafted bespoke gifts.",
    banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Golden%20Hands,%20Painted%20Pot.webp?updatedAt=1792652325323",
  }
};

export const OCCASION_META = {
  "festive": {
    name: "Festive & Celebrations",
    description: "Diwali, home blessings, and joyous celebrations.",
    banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Festive%20Diwali%20Diyas%20and%20Marigolds.webp?updatedAt=1792652325513",
  },
  "gifting": {
    name: "Handcrafted Gifting",
    description: "Personalized gifts, hampers and return tokens.",
    banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Floral%20Gift%20Box%20Still%20Life.webp?updatedAt=1792652325552",
  },
  "housewarming": {
    name: "Housewarming Decor",
    description: "Warm boho macrames, lamps, and wall clocks.",
    banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Sunlit%20Boho%20Craft%20Decor%20Banner.webp?updatedAt=1792652327727",
  }
};

export const FABRIC_META = {
  "cotton": {
    name: "Organic Cotton",
    description: "Natural macrame cords & woven bohemian textiles.",
    banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Sunlit%20Boho%20Craft%20Decor%20Banner.webp?updatedAt=1792652327727",
  },
  "terracotta": {
    name: "Earthen Terracotta",
    description: "Hand-thrown pottery and painted planter sets.",
    banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Golden%20Hands,%20Painted%20Pot.webp?updatedAt=1792652325323",
  },
  "wood": {
    name: "Reclaimed Wood",
    description: "Carved wooden frames and distressed rustic art plaques.",
    banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Floral%20Gift%20Box%20Still%20Life.webp?updatedAt=1792652325552",
  }
};

export const COLOR_META = {
  "yellow": { name: "Sunshine Yellow", hex: "#F6C41E" },
  "amber": { name: "Warm Amber", hex: "#FAB515" },
  "terracotta": { name: "Terracotta Rust", hex: "#C2593F" },
  "earth": { name: "Earth Brown", hex: "#8C6239" },
  "gold": { name: "Festive Gold", hex: "#D4AF37" }
};

