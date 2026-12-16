import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductListingPage from "@/components/ProductListingPage";

export const metadata = {
  title: "All Categories & Collections | Rainbow Art & Craft",
  description: "Browse all handmade home decor, wall art, lamps, planters, and personalized gifts on Rainbow Art & Craft.",
  alternates: {
    canonical: "https://rainbowartcraft.com/collections",
  },
  openGraph: {
    title: "All Categories & Collections | Rainbow Art & Craft",
    description: "Browse all handmade home decor, wall art, lamps, planters, and personalized gifts on Rainbow Art & Craft.",
    url: "https://rainbowartcraft.com/collections",
    siteName: "Rainbow Art & Craft",
    images: ["https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Diwali%20De%CC%81cor%20Showcase.webp?updatedAt=1792652328120"],
  },
};

export default function CollectionsOverviewPage() {
  return (
    <>
      <Navbar />
      <ProductListingPage
        title="All Collections & Products"
        description="Explore trending products across Men's Wear, Women's Fashion, Kids' Wear & Footwear at India's best mega prices."
        bannerImage="https://ik.imagekit.io/mahasell/mainhero.webp"
        filterType="all"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Categories & Collections", href: "/collections" },
        ]}
      />
      <Footer />
    </>
  );
}
