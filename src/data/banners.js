/**
 * Dynamic Banner, Campaign & Promotional Announcement Data for Rainbow Art & Craft
 */

// Hero slideshow slides
export const HERO_SLIDES = [
  {
    id: "hero-1",
    desktopBanner: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Diwali%20De%CC%81cor%20Showcase.webp?updatedAt=1792652328120",
    mobileBanner: "https://ik.imagekit.io/rainbowartz/Rainbow/Sunlit%20Boho%20Craft%20Studio%20Showcase.webp?updatedAt=1792652327980",
    eyebrow: "HANDMADE • UNIQUE • MEANINGFUL",
    headingLine1: "Bring Happiness",
    headingLine2: "Home with",
    headingAccent: "Handmade Creations",
    subheading: "Explore a beautiful collection of handicraft items made by skilled artisans. Perfect for home decor, gifting and adding a personal touch to your space.",
    ctaText: "Shop Handmade Products",
    ctaUrl: "/collections",
    features: ["Unique Designs", "Support Artisans", "Eco Friendly", "Made with Love"]
  },
  {
    id: "hero-2",
    desktopBanner: "https://ik.imagekit.io/rainbowartz/Rainbow/Sunlit%20Boho%20Craft%20Decor%20Banner.webp?updatedAt=1792652327727",
    mobileBanner: "https://ik.imagekit.io/rainbowartz/Rainbow/Sunlit%20Boho%20Craft%20Studio%20Showcase.webp?updatedAt=1792652327980",
    eyebrow: "WARM BOHO & FESTIVE VIBES",
    headingLine1: "Transform Your Space",
    headingLine2: "with Artisanal",
    headingAccent: "Craft & Decor",
    subheading: "Curated bohemian home accents, handcrafted lamps, and earthy terracotta pieces to make every corner sing with warmth.",
    ctaText: "Explore Collection",
    ctaUrl: "/collections/handmade-decor",
    features: ["100% Handcrafted", "Natural Materials", "Sustainable Craft", "Direct From Artisans"]
  }
];

// Section 2 Promotional Dual Cards Data
export const PROMO_DUAL_CARDS = {
  card1: {
    title: "Festive Collection",
    subtitle: "Handcrafted decor to make your celebrations special",
    ctaText: "Shop Now",
    ctaUrl: "/collections/festive-collection",
    image: "https://ik.imagekit.io/rainbowartz/Rainbow/Festive%20Diwali%20Diyas%20and%20Marigolds.webp?updatedAt=1792652325513",
    bgClass: "bg-[#FFF9E6]",
    accentColor: "#F6C41E",
    btnClass: "bg-[#F6C41E] hover:bg-[#E5B215] text-stone-900",
  },
  card2: {
    title: "Personalized Handmade Gifts",
    subtitle: "Make it extra special with custom orders",
    ctaText: "Order Now",
    ctaUrl: "/collections/custom-orders",
    image: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Floral%20Gift%20Box%20Still%20Life.webp?updatedAt=1792652325552",
    bgClass: "bg-[#FFF0F3]",
    accentColor: "#F43F5E",
    btnClass: "bg-[#F43F5E] hover:bg-[#E11D48] text-white",
  }
};

// Section 3: Artisan Story Data
export const ARTISAN_STORY_DATA = {
  title: "Crafted by Real People, Not Machines",
  subtitle: "Each product is handmade by skilled artisans with love, care and creativity.",
  image: "https://ik.imagekit.io/rainbowartz/Rainbow/Golden%20Hands,%20Painted%20Pot.webp?updatedAt=1792652325323",
  ctaText: "Meet Our Artisans",
  ctaUrl: "/pages/our-artisans",
  features: [
    { label: "Support Local Artisans", icon: "Users" },
    { label: "Sustainable & Eco Friendly", icon: "Leaf" },
    { label: "Truly Unique", icon: "Gem" }
  ]
};

// Top announcement bar messages
export const ANNOUNCEMENT_MESSAGES = [
  {
    id: "rainbow-msg-1",
    text: "🚚 Free Shipping on orders above ₹499 | ✨ Handmade with Love | 💛 Support Local Artisans | Get 10% OFF on your first order | Use Code: HELLO10",
    code: "HELLO10"
  }
];

// Sitewide coupons
export const PROMOTIONAL_COUPONS = [
  {
    code: "HELLO10",
    discountPercent: 10,
    minOrderAmount: 499,
    description: "Get 10% OFF on your first order",
  },
  {
    code: "RAINBOW20",
    discountPercent: 20,
    minOrderAmount: 1999,
    description: "Flat 20% Off on artisanal decor above ₹1,999",
  }
];
