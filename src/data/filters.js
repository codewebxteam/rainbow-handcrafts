/**
 * Dynamic Filter Specifications & Options for Rainbow Art & Craft
 */

export const FILTER_CRITERIA = {
  categories: [
    { label: "All Creations", value: "all" },
    { label: "Handmade Decor", value: "handmade-decor" },
    { label: "Wall Art", value: "wall-art" },
    { label: "Home & Living", value: "home-living" },
    { label: "Handcrafted Gifts", value: "gifts" },
    { label: "Festive Collection", value: "festive-collection" },
    { label: "Custom Orders", value: "custom-orders" },
  ],
  occasions: [
    { label: "All Occasions", value: "all" },
    { label: "Festive & Diwali Decor", value: "festive" },
    { label: "Housewarming & New Home", value: "housewarming" },
    { label: "Handmade Gifting", value: "gifting" },
    { label: "Everyday Living Nooks", value: "everyday" },
  ],

  priceRanges: [
    { label: "All Prices", min: 0, max: 2500000, value: "all" },
    { label: "Under ₹500", min: 0, max: 500, value: "under-500" },
    { label: "₹500 – ₹1,000", min: 500, max: 1000, value: "500-1000" },
    { label: "₹1,000 – ₹2,500", min: 1000, max: 2500, value: "1000-2500" },
    { label: "₹2,500 – ₹5,000", min: 2500, max: 5000, value: "2500-5000" },
    { label: "₹5,000 – ₹10,000", min: 5000, max: 10000, value: "5000-10000" },
    { label: "₹10,000 – ₹25,000", min: 10000, max: 25000, value: "10000-25000" },
  ],
  discounts: [
    { label: "All Items", minDiscount: 0, value: "all" },
    { label: "10% & Above", minDiscount: 10, value: "10" },
    { label: "20% & Above", minDiscount: 20, value: "20" },
    { label: "30% & Above", minDiscount: 30, value: "30" },
  ],
  availability: [
    { label: "All Creations", value: "all" },
    { label: "In Stock (Ready to Ship)", value: "in-stock" },
  ],
  sortOptions: [
    { label: "Featured Artworks", value: "featured" },
    { label: "Newest Arrivals", value: "newest" },
    { label: "Price: Low to High", value: "price-low-high" },
    { label: "Price: High to Low", value: "price-high-low" },
    { label: "Best Selling", value: "bestselling" },
    { label: "Customer Rating", value: "rating" },
  ],
};
