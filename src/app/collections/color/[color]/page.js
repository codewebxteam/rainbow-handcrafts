import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductListingPage from "@/components/ProductListingPage";
import { COLOR_META } from "@/data/products";

export async function generateMetadata({ params }) {
  const { color } = await params;
  const meta = COLOR_META[color] || {
    name: `${color ? color.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "Color"} Styles`,
    description: "Discover trending styles in vibrant colorways at mega discount wholesale rates.",
  };
  const title = `${meta.name} | Rainbow Art & Craft`;
  return {
    title,
    description: meta.description,
    alternates: {
      canonical: `https://rainbowart.com/collections/color/${color}`,
    },
    openGraph: {
      title,
      description: meta.description,
      url: `https://rainbowart.com/collections/color/${color}`,
    },
  };
}

export default async function ColorPage({ params }) {
  const { color } = await params;
  const meta = COLOR_META[color] || {
    name: `${color.replace("-", " ").toUpperCase()} Palette`,
    description: "Discover handcrafted creations in curated artistic colorways.",
    banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Diwali%20De%CC%81cor%20Showcase.webp?updatedAt=1792652328120",
  };

  return (
    <>
      <Navbar />
      <ProductListingPage
        title={meta.name}
        description={meta.description}
        bannerImage={meta.banner || "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Diwali%20De%CC%81cor%20Showcase.webp?updatedAt=1792652328120"}
        filterType="color"
        filterValue={color}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Colours", href: "/collections" },
          { name: meta.name, href: `/collections/color/${color}` },
        ]}
      />
      <Footer />
    </>
  );
}
