"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { PRODUCTS, CATEGORIES } from "@/lib/products";
import { PageHero } from "@/components/PageHero/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./ShopContent.module.css";

type SortOption = "default" | "price-low" | "price-high" | "popular";

const ITEMS_PER_PAGE = 12;

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function ShopContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") || "";

  const [category, setCategory] = useState(categoryParam || "All");
  const [sort, setSort] = useState<SortOption>("default");
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (categoryParam) {
      setCategory(CATEGORIES.includes(categoryParam as (typeof CATEGORIES)[number]) ? categoryParam : "All");
      setPage(1);
    }
  }, [categoryParam]);

  const filteredProducts = useMemo(() => {
    let list =
      category === "All"
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === category);

    if (sort === "price-low") list.sort((a, b) => a.price - b.price);
    if (sort === "price-high") list.sort((a, b) => b.price - a.price);
    if (sort === "popular")
      list.sort((a, b) => b.reviewCount - a.reviewCount);

    return list;
  }, [category, sort]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className={styles.main}>
      <PageHero
        title="Shop"
        intro="Discover premium nail supplies for professionals. From polishes to tools, find everything you need for flawless results."
      />

      <section className={styles.content}>
        <div className={styles.container}>
          <aside className={styles.sidebar}>
            <ScrollReveal type="fadeLeft">
              <h2 className={styles.sidebarTitle}>Categories</h2>
              <ul className={styles.categoryList}>
                <li>
                  <button
                    type="button"
                    className={`${styles.categoryBtn} ${category === "All" ? styles.active : ""}`}
                    onClick={() => {
                      setCategory("All");
                      setPage(1);
                    }}
                  >
                    All
                  </button>
                </li>
                {CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      className={`${styles.categoryBtn} ${category === cat ? styles.active : ""}`}
                      onClick={() => {
                        setCategory(cat);
                        setPage(1);
                      }}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </aside>

          <div className={styles.productsArea}>
            <div className={styles.toolbar}>
              <span className={styles.resultCount}>
                {filteredProducts.length} products
              </span>
              <select
                className={styles.sortSelect}
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as SortOption);
                  setPage(1);
                }}
                aria-label="Sort products"
              >
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>

            <div className={styles.grid}>
              {paginatedProducts.map((product, i) => (
                <ScrollReveal key={product.id} type="scale" delay={i % 6 * 50}>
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
                    <div className={styles.cardContent}>
                      <p className={styles.category}>{product.category}</p>
                      <h3 className={styles.cardTitle}>
                        <Link href={`/product/${product.id}`}>{product.name}</Link>
                      </h3>
                      <span className={styles.price}>
                        {formatPrice(product.price)}
                      </span>
                      <Link
                        href={`/product/${product.id}`}
                        className={styles.addToCart}
                      >
                        Add to Cart
                      </Link>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            {totalPages > 1 && (
              <nav className={styles.pagination} aria-label="Product pagination">
                <button
                  type="button"
                  className={styles.pageBtn}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  aria-label="Previous page"
                >
                  Previous
                </button>
                <span className={styles.pageInfo}>
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  className={styles.pageBtn}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  aria-label="Next page"
                >
                  Next
                </button>
              </nav>
            )}
          </div>
        </div>
      </section>

      <section className={styles.ctaBanner}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaHeading}>Get 10% Off Your First Order</h2>
          <p className={styles.ctaText}>
            Sign up for our newsletter and receive a discount code.
          </p>
          <Link href="/contact" className={styles.ctaBtn}>
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
