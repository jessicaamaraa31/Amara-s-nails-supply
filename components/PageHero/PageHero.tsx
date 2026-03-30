"use client";

import Image from "next/image";
import styles from "./PageHero.module.css";

interface PageHeroProps {
  title: string;
  intro?: string;
  compact?: boolean;
}

export function PageHero({ title, intro, compact = false }: PageHeroProps) {
  return (
    <section
      className={`${styles.hero} ${compact ? styles.compact : ""}`}
      aria-labelledby="page-hero-heading"
    >
      <div className={styles.background}>
        <Image
          src="/images/hero-salon.png"
          alt="Professional nail salon with manicure stations and polish display"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <h1 id="page-hero-heading" className={styles.headline}>
          {title}
        </h1>
        {intro && <p className={styles.subtext}>{intro}</p>}
      </div>
    </section>
  );
}
