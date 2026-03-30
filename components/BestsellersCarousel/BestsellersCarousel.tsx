"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { PRODUCTS, BESTSELLER_IDS } from "@/lib/products";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { useWindowSize } from "@/hooks/useWindowSize";
import styles from "./BestsellersCarousel.module.css";

const bestsellers = BESTSELLER_IDS.map((id) =>
  PRODUCTS.find((p) => p.id === id)
).filter(Boolean) as typeof PRODUCTS;

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function BestsellersCarousel() {
  const [index, setIndex] = useState(0);
  const { width } = useWindowSize();
  const itemsPerView = width < 481 ? 1 : width < 769 ? 2 : 4;

  const maxIndex = Math.max(0, bestsellers.length - itemsPerView);

  const goPrev = () => setIndex((i) => Math.max(0, i - 1));
  const goNext = () => setIndex((i) => Math.min(maxIndex, i + 1));

  return (
    <section className={styles.section} aria-labelledby="bestsellers-heading">
      <div className={styles.container}>
        <ScrollReveal type="fadeUp">
          <div className={styles.header}>
            <h2 id="bestsellers-heading" className={styles.heading}>
              Best Sellers
            </h2>
            <p className={styles.subheading}>
              Top picks from nail techs everywhere
            </p>
          </div>
        </ScrollReveal>

        <div className={styles.carouselWrapper}>
          <button
            type="button"
            className={styles.arrow}
            onClick={goPrev}
            disabled={index === 0}
            aria-label="Previous products"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className={styles.trackWrapper}>
            <div
              className={styles.track}
              style={{
                transform: `translateX(-${index * (100 / itemsPerView)}%)`,
              }}
            >
              {bestsellers.map((product) => (
                <div key={product.id} className={styles.slide}>
                  <Link href={`/product/${product.id}`} className={styles.card}>
                    <div className={styles.imageWrapper}>
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 25vw"
                        className={styles.image}
                      />
                    </div>
                    <h3 className={styles.title}>{product.name}</h3>
                    <span className={styles.price}>{formatPrice(product.price)}</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className={styles.arrow}
            onClick={goNext}
            disabled={index >= maxIndex}
            aria-label="Next products"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        <div className={styles.dots}>
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              type="button"
              className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
            />
          ))}
        </div>

        <ScrollReveal type="fadeUp">
          <div className={styles.ctaWrapper}>
            <Link href="/shop" className={styles.cta}>
              Shop All
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
