import { Hero } from "@/components/Hero/Hero";
import { FeaturedProducts } from "@/components/FeaturedProducts/FeaturedProducts";
import { CategoriesSection } from "@/components/CategoriesSection/CategoriesSection";
import { AboutSection } from "@/components/AboutSection/AboutSection";
import { BestsellersCarousel } from "@/components/BestsellersCarousel/BestsellersCarousel";
import { Testimonials } from "@/components/Testimonials/Testimonials";
import { PromoBanner } from "@/components/PromoBanner/PromoBanner";
import { CTASection } from "@/components/CTASection/CTASection";
import styles from "./page.module.css";

export const metadata = {
  title: "Premium Nail Supplies for Flawless Nails",
  description:
    "Professional-grade nail supplies for nail techs in Ghana. Shop gel polishes, acrylic kits, nail tools, and accessories. Free delivery on orders over GHS 500.",
};

export default function HomePage() {
  return (
    <div className={styles.main}>
      <Hero />
      <FeaturedProducts />
      <CategoriesSection />
      <AboutSection />
      <BestsellersCarousel />
      <Testimonials />
      <PromoBanner />
      <CTASection />
    </div>
  );
}
