import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./PromoBanner.module.css";

export function PromoBanner() {
  return (
    <section className={styles.section} aria-labelledby="promo-heading">
      <ScrollReveal type="fadeUp">
        <div className={styles.banner}>
          <div className={styles.content}>
            <h2 id="promo-heading" className={styles.heading}>
              15% Off Your First Order
            </h2>
            <p className={styles.text}>
              Free delivery on orders over GHS 500. Use code WELCOME15 at checkout.
            </p>
            <Link href="/shop" className={styles.cta}>
              Shop Now
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
