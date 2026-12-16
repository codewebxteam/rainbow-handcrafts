/**
 * Dynamic Navigation Configuration for Rainbow Art & Craft
 * Matching the artisanal and handmade catalog navigation
 */

// Desktop Header Navigation Items
export const HEADER_NAV_ITEMS = [
  {
    id: "home",
    name: "Home",
    href: "/",
    isExact: true,
  },
  {
    id: "handmade-decor",
    name: "Handmade Decor",
    href: "/collections/handmade-decor",
    sublinks: [
      { name: "All Handmade Decor", href: "/collections/handmade-decor", description: "Macrame, Planters, Lamps & Accents" },
      { name: "Macrame Wall Decor", href: "/collections/handmade-decor", description: "Handwoven bohemian macrame tapestries" },
      { name: "Terracotta & Ceramic Planters", href: "/collections/handmade-decor", description: "Hand-painted earthen pots & planters" },
      { name: "Handcrafted Lamps & Lanterns", href: "/collections/handmade-decor", description: "Warm cozy ambient lighting" },
    ],
  },
  {
    id: "wall-art",
    name: "Wall Art",
    href: "/collections/wall-art",
    sublinks: [
      { name: "All Wall Art", href: "/collections/wall-art", description: "Paintings, Clocks & Hangings" },
      { name: "Canvas & Wood Paintings", href: "/collections/wall-art", description: "Hand-painted folk & bohemian art" },
      { name: "Resin Art Wall Clocks", href: "/collections/wall-art", description: "Modern glossy handmade ocean & marble clocks" },
      { name: "Dreamcatchers", href: "/collections/wall-art", description: "Feathered & woven authentic charms" },
    ],
  },
  {
    id: "home-living",
    name: "Home & Living",
    href: "/collections/home-living",
    sublinks: [
      { name: "Table & Shelf Decor", href: "/collections/home-living", description: "Wooden figurines & showpieces" },
      { name: "Handmade Photo Frames", href: "/collections/home-living", description: "Carved wooden & floral memory keepers" },
      { name: "Coasters & Trays", href: "/collections/home-living", description: "Resin, wood & hand-painted tableware" },
    ],
  },
  {
    id: "gifts",
    name: "Gifts",
    href: "/collections/gifts",
    sublinks: [
      { name: "Handcrafted Gift Hampers", href: "/collections/gifts", description: "Festive & wedding celebration boxes" },
      { name: "Hand-painted Keychains", href: "/collections/gifts", description: "Custom engraved and illustrated tokens" },
      { name: "Festive Return Favors", href: "/collections/gifts", description: "Thoughtful artisanal celebration favors" },
    ],
  },
  {
    id: "festive-collection",
    name: "Festive Collection",
    href: "/collections/festive-collection",
    badge: "Festive",
    isFestive: true,
  },
  {
    id: "custom-orders",
    name: "Custom Orders",
    href: "/collections/custom-orders",
    badge: "Custom",
  },
  {
    id: "new-arrivals",
    name: "New Arrivals",
    href: "/new-arrivals",
    badge: "New",
  },
];

// All Categories Dropdown List for the "☰ All Categories ▾" yellow button
export const ALL_CATEGORIES_MENU = [
  { name: "Home Decor", href: "/collections/handmade-decor", icon: "Home" },
  { name: "Wall Hangings", href: "/collections/wall-art", icon: "Sparkles" },
  { name: "Handcrafted Gifts", href: "/collections/gifts", icon: "Gift" },
  { name: "Paintings & Art", href: "/collections/wall-art", icon: "Palette" },
  { name: "Table Decor", href: "/collections/home-living", icon: "Layers" },
  { name: "Festive & Seasonal", href: "/collections/festive-collection", icon: "Flame" },
  { name: "Custom Orders", href: "/collections/custom-orders", icon: "Heart" },
  { name: "Planters & Pots", href: "/collections/handmade-decor", icon: "Flower2" },
  { name: "Handcrafted Dolls", href: "/collections/gifts", icon: "Smile" },
];

// Mobile Bottom Navigation Bar Links
export const MOBILE_BOTTOM_NAV_ITEMS = [
  { id: "home", label: "Home", href: "/", icon: "Home" },
  { id: "categories", label: "Categories", href: "/collections", icon: "Grid" },
  { id: "search", label: "Search", href: "/search", icon: "Search" },
  { id: "wishlist", label: "Wishlist", href: "/wishlist", icon: "Heart", showBadge: true },
  { id: "account", label: "Account", href: "/account", icon: "User" },
];

// Footer Columns matching Rainbow Art & Craft
export const FOOTER_COLUMNS = [
  {
    id: "quick-links",
    title: "QUICK LINKS",
    links: [
      { label: "Home", href: "/" },
      { label: "Shop", href: "/collections" },
      { label: "About Us", href: "/pages/about-us" },
      { label: "Our Artisans", href: "/pages/our-artisans" },
      { label: "Blog", href: "/pages/blog" },
      { label: "Contact Us", href: "/pages/contact-us" },
    ],
  },
  {
    id: "customer-support",
    title: "CUSTOMER SUPPORT",
    links: [
      { label: "Track Order", href: "/track" },
      { label: "Shipping Policy", href: "/pages/shipping-policy" },
      { label: "Return & Refund", href: "/return-policy" },
      { label: "FAQs", href: "/pages/faq" },
      { label: "Help Center", href: "/pages/help-center" },
    ],
  },
  {
    id: "my-account",
    title: "MY ACCOUNT",
    links: [
      { label: "Login", href: "/login" },
      { label: "My Orders", href: "/account" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Addresses", href: "/account" },
      { label: "Support", href: "/pages/contact-us" },
    ],
  },
  {
    id: "social",
    title: "FOLLOW US",
    links: [
      { label: "Instagram (@rainbowartcraft)", href: "https://instagram.com/rainbowartcraft", isExternal: true },
      { label: "Facebook", href: "https://facebook.com/rainbowartcraft", isExternal: true },
      { label: "YouTube", href: "https://youtube.com/@rainbowartcraft", isExternal: true },
      { label: "Pinterest", href: "https://pinterest.com/rainbowartcraft", isExternal: true },
    ],
  },
];
