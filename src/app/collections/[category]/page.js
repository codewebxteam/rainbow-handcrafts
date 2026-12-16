import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductListingPage from "@/components/ProductListingPage";
import { CATEGORY_META, OCCASION_META } from "@/data/products";

export async function generateMetadata({ params }) {
  const { category } = await params;
  const isOccasion = Boolean(OCCASION_META[category]);
  const meta = isOccasion 
    ? OCCASION_META[category] 
    : (CATEGORY_META[category] || {
        name: category === "sarees" || category === "all" ? "Art & Craft Collections" : `${category.replace("-", " ").toUpperCase()}`,
        description: "Discover handcrafted home decor, wall art, terracotta pottery, and unique gifts.",
        banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Diwali%20De%CC%81cor%20Showcase.webp?updatedAt=1792652328120",
      });

  const title = `${meta.name} | Rainbow Art & Craft`;
  const description = meta.description;
  const canonicalUrl = `https://rainbowart.com/collections/${category}`;
  const banner = meta.banner || "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Diwali%20De%CC%81cor%20Showcase.webp?updatedAt=1792652328120";

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | Rainbow Art & Craft`,
      description,
      url: canonicalUrl,
      siteName: "Rainbow Art & Craft",
      images: [
        {
          url: banner,
          width: 1200,
          height: 630,
          alt: meta.name,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Rainbow Art & Craft`,
      description,
      images: [banner],
    },
  };
}

export default async function CategoryPage({ params }) {
  const { category } = await params;

  // Support category slugs or occasion direct aliases like /collections/festive
  const isOccasion = Boolean(OCCASION_META[category]);
  const meta = isOccasion 
    ? OCCASION_META[category] 
    : (CATEGORY_META[category] || {
        name: category === "sarees" || category === "all" ? "Art & Craft Collections" : `${category.replace("-", " ").toUpperCase()}`,
        description: "Discover handcrafted home decor, wall art, terracotta pottery, and unique gifts.",
        banner: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Diwali%20De%CC%81cor%20Showcase.webp?updatedAt=1792652328120",
      });

  const isAll = category === "sarees" || category === "all";

  return (
    <>
      <Navbar />
      <ProductListingPage
        title={meta.name}
        description={meta.description}
        bannerImage={meta.banner || "https://ik.imagekit.io/mahasell/mainhero.webp"}
        filterType={isAll ? "all" : isOccasion ? "occasion" : "category"}
        filterValue={isAll ? null : category}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Collections", href: "/collections" },
          { name: meta.name, href: `/collections/${category}` },
        ]}
      />
      <Footer />
    </>
  );
}
