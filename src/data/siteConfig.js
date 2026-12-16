/**
 * Core Site Configuration & Branding Metadata for Rainbow Art & Craft
 * Consumed across Header, Footer, Checkout, and Meta tags.
 */
export const SITE_CONFIG = {
  brandName: "Rainbow",
  brandNameUpper: "RAINBOW ART & CRAFT",
  companyName: "Rainbow Art & Craft",
  legalEntity: "Rainbow Art & Craft Private Limited",
  tagline: "Handmade Creations for a Brighter, Happier World",
  subTagline: "Support Artisans • Celebrate Creativity",
  logoUrl: "https://ik.imagekit.io/rainbowartz/Rainbow/rainbowLogo.png",
  contact: {
    phone: "+91 9770150015",
    phoneDisplay: "+91 9770150015",
    whatsapp: "+91 9770150015",
    email: "support@rainbowartcraft.com",
    address: "Rainbow Art & Craft Studio • Handcrafted with Love in India",
    workingHours: "Open All 7 Days: 10:00 AM – 8:00 PM IST",
  },
  socialLinks: {
    instagram: "https://instagram.com/rainbowartcraft",
    facebook: "https://facebook.com/rainbowartcraft",
    youtube: "https://youtube.com/@rainbowartcraft",
    pinterest: "https://pinterest.com/rainbowartcraft",
  },
  currencies: [
    { code: "INR", symbol: "₹", name: "Indian Rupee", rate: 1.0 },
    { code: "USD", symbol: "$", name: "US Dollar", rate: 0.012 },
    { code: "GBP", symbol: "£", name: "British Pound", rate: 0.0095 },
    { code: "AED", symbol: "AED", name: "UAE Dirham", rate: 0.044 },
  ],
  certifications: [
    { name: "100% Handmade", icon: "Hand", description: "Crafted by skilled artisans" },
    { name: "Support Artisans", icon: "Heart", description: "Empowering rural crafts" },
    { name: "Eco Friendly", icon: "Leaf", description: "Sustainable materials" },
    { name: "Safe Delivery", icon: "Truck", description: "Secure doorstep shipping" },
  ],
  paymentBadges: [
    { id: "upi", name: "UPI Instant (GPay / PhonePe / Paytm)" },
    { id: "visa", name: "Visa" },
    { id: "mastercard", name: "Mastercard" },
    { id: "rupay", name: "RuPay" },
    { id: "netbanking", name: "Net Banking" },
    { id: "cod", name: "Cash on Delivery" },
  ],
};
