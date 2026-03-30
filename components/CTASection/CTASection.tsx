import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./CTASection.module.css";

export function CTASection() {
  return (
    <section className={styles.section} aria-labelledby="cta-heading">
      <ScrollReveal type="fadeUp">
        <div className={styles.wrapper}>
          <h2 id="cta-heading" className={styles.heading}>
            Start Your Nail Journey Today
          </h2>
          <p className={styles.text}>
            Join thousands of nail techs who trust AMARA&apos;S for premium
            supplies. Browse our collection and find everything you need.
          </p>
          <Link href="/shop" className={styles.cta}>
            Shop Now
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
