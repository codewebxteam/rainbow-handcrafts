import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductListingPage from "@/components/ProductListingPage";
import { OCCASION_META } from "@/data/products";

export async function generateMetadata({ params }) {
  const { occasion } = await params;
  const meta = OCCASION_META[occasion] || {
    name: `${occasion ? occasion.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "Occasion"} Collections`,
    description: "Curated collections styled for your special celebrations at unbeatable wholesale rates.",
  };
  const title = `${meta.name} | Rainbow Art & Craft`;
  return {
    title,
    description: meta.description,
    alternates: {
      canonical: `https://rainbowart.com/collections/occasion/${occasion}`,
    },
    openGraph: {
      title,
      description: meta.description,
      url: `https://rainbowart.com/collections/occasion/${occasion}`,
    },
  };
}

export default async function OccasionPage({ params }) {
  const { occasion } = await params;
  const meta = OCCASION_META[occasion] || {
    name: `${occasion.replace("-", " ").toUpperCase()} Crafts`,
    description: "Curated handcrafted collections created for your special celebrations and home decor.",
    banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Festive%20Diwali%20Diyas%20and%20Marigolds.webp?updatedAt=1792652325513",
  };

  return (
    <>
      <Navbar />
      <ProductListingPage
        title={meta.name}
        description={meta.description}
        bannerImage={meta.banner || "https://ik.imagekit.io/rainbowartz/Rainbow/Festive%20Diwali%20Diyas%20and%20Marigolds.webp?updatedAt=1792652325513"}
        filterType="occasion"
        filterValue={occasion}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Occasions", href: "/collections" },
          { name: meta.name, href: `/collections/occasion/${occasion}` },
        ]}
      />
      <Footer />
    </>
  );
}
