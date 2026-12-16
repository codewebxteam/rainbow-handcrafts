import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductListingPage from "@/components/ProductListingPage";

export const metadata = {
  title: "Bestsellers • Most Popular Handmade Creations | Rainbow Art & Craft",
  description: "Explore India's most loved and highest-rated handmade decor, macrame, terracotta planters, and custom gifts on Rainbow Art & Craft.",
  alternates: {
    canonical: "https://rainbowartcraft.com/bestsellers",
  },
  openGraph: {
    title: "Bestsellers • Most Popular Products | Rainbow Art & Craft",
    description: "Explore India's most loved and highest-rated handmade decor, macrame, terracotta planters, and custom gifts on Rainbow Art & Craft.",
    url: "https://rainbowartcraft.com/bestsellers",
    siteName: "Rainbow Art & Craft",
    images: ["https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Diwali%20De%CC%81cor%20Showcase.webp?updatedAt=1792652328120"],
  },
};

export default function BestsellersPage() {
  return (
    <>
      <Navbar />
      <ProductListingPage
        title="Bestsellers • Top Trending Deals"
        description="Explore India's most loved and highest-rated trending fashion, footwear and festive styles at wholesale prices."
        bannerImage="https://ik.imagekit.io/mahasell/mainhero.webp"
        filterType="bestseller"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Bestsellers", href: "/bestsellers" },
        ]}
      />
      <Footer />
    </>
  );
}
