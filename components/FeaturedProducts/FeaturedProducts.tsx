import Link from "next/link";
import { PRODUCTS, FEATURED_IDS } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./FeaturedProducts.module.css";

const featuredProducts = FEATURED_IDS.map((id) =>
  PRODUCTS.find((p) => p.id === id)
).filter(Boolean) as typeof PRODUCTS;

export function FeaturedProducts() {
  return (
    <section className={styles.section} aria-labelledby="featured-heading">
      <div className={styles.container}>
        <ScrollReveal type="fadeUp">
          <div className={styles.header}>
            <h2 id="featured-heading" className={styles.heading}>
              Featured Products
            </h2>
            <p className={styles.subheading}>
              Handpicked favorites from our most popular categories
            </p>
          </div>
        </ScrollReveal>

        <div className={styles.grid}>
          {featuredProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} delay={i * 100} />
          ))}
        </div>

        <ScrollReveal type="fadeUp">
          <div className={styles.ctaWrapper}>
            <Link href="/shop" className={styles.cta}>
              View All Products
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
