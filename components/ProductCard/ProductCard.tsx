"use client";

import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/products";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
  delay?: number;
  showQuickView?: boolean;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(price);
}

export function ProductCard({ product, delay = 0, showQuickView = false }: ProductCardProps) {
  return (
    <ScrollReveal type="scale" delay={delay}>
      <article className={styles.card}>
        <Link href={`/product/${product.id}`} className={styles.imageLink}>
          <div className={styles.imageWrapper}>
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
              className={styles.image}
            />
          </div>
        </Link>
        <div className={styles.content}>
          <p className={styles.category}>{product.category}</p>
          <h3 className={styles.title}>
            <Link href={`/product/${product.id}`}>{product.name}</Link>
          </h3>
          <div className={styles.priceRow}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className={styles.originalPrice}>
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <Link
            href={`/product/${product.id}`}
            className={styles.addToCart}
          >
            Add to Cart
          </Link>
        </div>
      </article>
    </ScrollReveal>
  );
}
