import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartWishlistProvider } from "@/context/CartWishlistContext";
import { AuthProvider } from "@/context/AuthContext";
import { StoreConfigProvider } from "@/context/StoreConfigContext";
import MobileBottomNav from "@/components/MobileBottomNav";
import WelcomeModal from "@/components/WelcomeModal";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  metadataBase: new URL("https://rainbowartcraft.com"),
  title: {
    default: "Rainbow Art & Craft | Handmade Home Decor, Wall Art & Gifts",
    template: "%s | Rainbow Art & Craft",
  },
  description: "Shop at Rainbow Art & Craft for authentic handcrafted home decor, boho macrame, terracotta planters, resin art clocks, festive diyas and personalized gifts made by Indian artisans.",
  keywords: [
    "Rainbow Art & Craft",
    "handmade home decor India",
    "boho craft decor",
    "macrame wall hangings",
    "hand-painted terracotta planters",
    "resin art clocks",
    "festive diyas Diwali",
    "custom personalized gifts",
    "handcrafted gifts online",
    "Indian artisanal handicrafts"
  ],
  authors: [{ name: "Rainbow Art & Craft", url: "https://rainbowartcraft.com" }],
  creator: "Rainbow Art & Craft",
  publisher: "Rainbow Art & Craft",
  applicationName: "Rainbow Art & Craft",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://rainbowartcraft.com",
    siteName: "Rainbow Art & Craft",
    title: "Rainbow Art & Craft | Handmade Home Decor, Wall Art & Gifts",
    description: "Handcrafted creations for a brighter, happier world. Support local artisans and celebrate creativity.",
    images: [
      {
        url: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Diwali%20De%CC%81cor%20Showcase.webp?updatedAt=1792652328120",
        width: 1200,
        height: 630,
        alt: "Rainbow Art & Craft Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rainbow Art & Craft | Handmade Creations",
    description: "Support local artisans. Explore handmade home decor, wall art, and personalized gifts.",
    images: ["https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Diwali%20De%CC%81cor%20Showcase.webp?updatedAt=1792652328120"],
    creator: "@rainbowartcraft",
  },
  icons: {
    icon: [
      { url: "https://ik.imagekit.io/rainbowartz/Rainbow/rainbowLogo.png", sizes: "any" }
    ],
    shortcut: "https://ik.imagekit.io/rainbowartz/Rainbow/rainbowLogo.png",
    apple: "https://ik.imagekit.io/rainbowartz/Rainbow/rainbowLogo.png",
  },
};

const jsonLdWebsite = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://rainbowartcraft.com/#website",
      "url": "https://rainbowartcraft.com",
      "name": "Rainbow Art & Craft",
      "description": "Handmade Home Decor, Wall Art & Gifts",
      "potentialAction": [
        {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://rainbowartcraft.com/search?q={search_term_string}"
          },
          "query-input": "required name=search_term_string"
        }
      ],
      "inLanguage": "en-IN"
    },
    {
      "@type": "Organization",
      "@id": "https://rainbowartcraft.com/#organization",
      "name": "Rainbow Art & Craft",
      "legalName": "Rainbow Art & Craft",
      "url": "https://rainbowartcraft.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://ik.imagekit.io/rainbowartz/Rainbow/rainbowLogo.png",
        "caption": "Rainbow Art & Craft Logo"
      },
      "sameAs": [
        "https://instagram.com/rainbowartcraft",
        "https://facebook.com/rainbowartcraft"
      ]
    }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-white text-[#1E1B18] selection:bg-[#F6C41E] selection:text-[#1E1B18] pb-16 lg:pb-0">
        <StoreConfigProvider>
          <AuthProvider>
            <CartWishlistProvider>
              {children}
              {/* Welcome Greeting Popup After Login */}
              <WelcomeModal />
              {/* Fixed Mobile Bottom Navigation Tab (Hidden on Desktop) */}
              <MobileBottomNav />
            </CartWishlistProvider>
          </AuthProvider>
        </StoreConfigProvider>
      </body>
    </html>
  );
}
