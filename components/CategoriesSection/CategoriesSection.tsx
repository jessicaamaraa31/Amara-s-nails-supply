import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/lib/products";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./CategoriesSection.module.css";

const CATEGORY_IMAGES: Record<string, string> = {
  "Nail Polishes": "https://picsum.photos/seed/catpolish/600/400",
  "Nail Tools": "https://picsum.photos/seed/cattools/600/400",
  "Nail Care": "https://picsum.photos/seed/catcare/600/400",
  "Nail Accessories": "https://picsum.photos/seed/catacc/600/400",
};

export function CategoriesSection() {
  return (
    <section className={styles.section} aria-labelledby="categories-heading">
      <div className={styles.container}>
        <ScrollReveal type="fadeUp">
          <div className={styles.header}>
            <h2 id="categories-heading" className={styles.heading}>
              Shop by Category
            </h2>
            <p className={styles.subheading}>
              Find exactly what you need for your nail business
            </p>
          </div>
        </ScrollReveal>

        <div className={styles.grid}>
          {CATEGORIES.map((category, i) => (
            <ScrollReveal key={category} type="fadeUp" delay={i * 100}>
              <Link
                href={`/shop?category=${encodeURIComponent(category)}`}
                className={styles.card}
              >
                <div className={styles.imageWrapper}>
                  <Image
                    src={CATEGORY_IMAGES[category] || "https://picsum.photos/600/400"}
                    alt={`${category} products`}
                    fill
                    sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 25vw"
                    className={styles.image}
                  />
                  <div className={styles.overlay} />
                </div>
                <h3 className={styles.cardTitle}>{category}</h3>
                <span className={styles.arrow}>Explore</span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
