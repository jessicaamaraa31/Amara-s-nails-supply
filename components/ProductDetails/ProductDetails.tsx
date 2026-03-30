"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/products";
import { PRODUCTS } from "@/lib/products";
import { PageHero } from "@/components/PageHero/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./ProductDetails.module.css";

interface ProductDetailsProps {
  product: Product;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

function StarDisplay({ rating }: { rating: number }) {
  const filled = Math.round(rating);
  return (
    <span className={styles.stars} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={i < filled ? styles.starFilled : styles.starEmpty}
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </span>
  );
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedVariation, setSelectedVariation] = useState<string | null>(null);

  const images = product.images && product.images.length > 0
    ? product.images
    : [product.image];

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxOpen]);

  return (
    <div className={styles.main}>
      <PageHero title={product.name} compact />

      <section className={styles.product}>
        <div className={styles.container}>
          <div className={styles.gallery}>
            <ScrollReveal type="fadeLeft">
              <div
                className={styles.mainImage}
                onClick={() => setLightboxOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setLightboxOpen(true)}
                aria-label="View full size image"
              >
                <Image
                  src={images[selectedImage]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.image}
                  priority
                />
              </div>
              {images.length > 1 && (
                <div className={styles.thumbnails}>
                  {images.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`${styles.thumb} ${i === selectedImage ? styles.thumbActive : ""}`}
                      onClick={() => setSelectedImage(i)}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} angle ${i + 1}`}
                        fill
                        sizes="80px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </ScrollReveal>
          </div>

          <div className={styles.info}>
            <ScrollReveal type="fadeRight">
              <p className={styles.category}>{product.category}</p>
              <h1 className={styles.title}>{product.name}</h1>
              <div className={styles.rating}>
                <StarDisplay rating={product.rating} />
                <span className={styles.reviewCount}>
                  ({product.reviewCount} reviews)
                </span>
              </div>
              <div className={styles.priceRow}>
                <span className={styles.price}>{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className={styles.originalPrice}>
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>

              <p className={styles.description}>{product.description}</p>

              {product.variations?.map((v) => (
                <div key={v.name} className={styles.variation}>
                  <label className={styles.variationLabel}>{v.name}</label>
                  <div className={styles.variationOptions}>
                    {v.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`${styles.variationBtn} ${selectedVariation === opt ? styles.variationBtnActive : ""}`}
                        onClick={() => setSelectedVariation(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <div className={styles.actions}>
                <div className={styles.quantity}>
                  <label htmlFor="quantity" className={styles.quantityLabel}>
                    Quantity
                  </label>
                  <div className={styles.quantityControls}>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <input
                      id="quantity"
                      type="number"
                      min={1}
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                      }
                      aria-label="Quantity"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className={styles.addToCart}
                  disabled={!product.inStock}
                >
                  Add to Cart
                </button>
              </div>

              <div className={styles.delivery}>
                <h3 className={styles.deliveryTitle}>Delivery & Returns</h3>
                <p>Free delivery on orders over GHS 500. Standard delivery 3-5 business days across Ghana.</p>
                <p>30-day return policy on unopened items.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className={styles.related}>
          <div className={styles.container}>
            <ScrollReveal type="fadeUp">
              <h2 className={styles.relatedHeading}>You May Also Like</h2>
              <div className={styles.relatedGrid}>
                {relatedProducts.map((p, i) => (
                  <ScrollReveal key={p.id} type="scale" delay={i * 80}>
                    <Link href={`/product/${p.id}`} className={styles.relatedCard}>
                      <div className={styles.relatedImage}>
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          sizes="(max-width: 480px) 50vw, 25vw"
                        />
                      </div>
                      <h3 className={styles.relatedTitle}>{p.name}</h3>
                      <span className={styles.relatedPrice}>
                        {formatPrice(p.price)}
                      </span>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {lightboxOpen && (
        <div
          className={styles.lightbox}
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery"
        >
          <div
            className={styles.lightboxContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={() => setLightboxOpen(false)}
              aria-label="Close gallery"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
            <Image
              src={images[selectedImage]}
              alt={product.name}
              fill
              sizes="90vw"
              className={styles.lightboxImage}
            />
          </div>
        </div>
      )}
    </div>
  );
}
