import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductListingPage from "@/components/ProductListingPage";
import { FABRIC_META } from "@/data/products";

export async function generateMetadata({ params }) {
  const { fabric } = await params;
  const meta = FABRIC_META[fabric] || {
    name: `${fabric ? fabric.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "Material"} Collections`,
    description: "Explore handcrafted collections made with verified natural artisan materials.",
  };
  const title = `${meta.name} | Rainbow Art & Craft`;
  return {
    title,
    description: meta.description,
    alternates: {
      canonical: `https://rainbowart.com/collections/fabric/${fabric}`,
    },
    openGraph: {
      title,
      description: meta.description,
      url: `https://rainbowart.com/collections/fabric/${fabric}`,
    },
  };
}

export default async function FabricPage({ params }) {
  const { fabric } = await params;
  const meta = FABRIC_META[fabric] || {
    name: `${fabric.replace("-", " ").toUpperCase()} Craft`,
    description: "Authentic handcrafted creations made with certified natural materials.",
    banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Diwali%20De%CC%81cor%20Showcase.webp?updatedAt=1792652328120",
  };

  return (
    <>
      <Navbar />
      <ProductListingPage
        title={meta.name}
        description={meta.description}
        bannerImage={meta.banner || "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Diwali%20De%CC%81cor%20Showcase.webp?updatedAt=1792652328120"}
        filterType="fabric"
        filterValue={fabric}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Materials", href: "/collections" },
          { name: meta.name, href: `/collections/fabric/${fabric}` },
        ]}
      />
      <Footer />
    </>
  );
}
