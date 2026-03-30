"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./Hero.module.css";

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
      setMounted(true);
    } else {
      setMounted(true);
    }
  }, []);

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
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
        <h1
          id="hero-heading"
          className={`${styles.headline} ${mounted ? styles.animateIn : ""}`}
          style={{ animationDelay: "0ms" }}
        >
          Premium Nail Supplies for Flawless Nails
        </h1>
        <p
          className={`${styles.subtext} ${mounted ? styles.animateIn : ""}`}
          style={{ animationDelay: "150ms" }}
        >
          Professional-grade products trusted by nail techs. From gel polishes to
          precision tools, everything you need for salon-quality results.
        </p>
        <Link
          href="/shop"
          className={`${styles.cta} ${mounted ? styles.animateIn : ""}`}
          style={{ animationDelay: "300ms" }}
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
