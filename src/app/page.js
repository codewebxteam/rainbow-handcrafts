import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import ShopByCategory from "@/components/ShopByCategory";
import FeaturedCollectionBanner from "@/components/FeaturedCollectionBanner";
import BestsellersSection from "@/components/BestsellersSection";
import BrandStory from "@/components/BrandStory";
import ShopByOccasion from "@/components/ShopByOccasion"; // Renders Featured Collection 6-grid
import WhyChooseRainbow from "@/components/WhyChooseRainbow";
import CustomerTestimonials from "@/components/CustomerTestimonials";
import InstagramUgc from "@/components/InstagramUgc";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      {/* 1. Announcement Bar, Header, Search & Subnav */}
      <Navbar />

      {/* 2. Hero Carousel (Hero 1, Hero 2, Mobile view) */}
      <HeroSlider />

      {/* 3. Shop by Category (7 categories) */}
      <ShopByCategory />

      {/* 4. Section 2: Dual Promo Banners (Festive Collection + Personalized Gifts) */}
      <FeaturedCollectionBanner />

      {/* 5. Best Sellers (5 curated products with yellow Add to Cart buttons) */}
      <BestsellersSection />

      {/* 6. Section 3: Crafted by Real People, Not Machines (Artisan hands pot painting) */}
      <BrandStory />

      {/* 7. Featured Collection (6 collections) */}
      <ShopByOccasion />

      {/* 8. Why Choose Rainbow? (5 pastel badges) */}
      <WhyChooseRainbow />

      {/* 9. Customer Love ❤️ (3 testimonials) */}
      <CustomerTestimonials />

      {/* 10. Follow Our Creative Journey (Instagram UGC) */}
      <InstagramUgc />

      {/* 11. Join the Rainbow Family Newsletter Banner */}
      <NewsletterSection />

      {/* 12. Footer */}
      <Footer />
    </main>
  );
}
