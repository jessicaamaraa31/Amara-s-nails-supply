"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./Testimonials.module.css";

const TESTIMONIALS = [
  {
    id: "1",
    quote:
      "The gel polishes last forever on my clients. Best quality I have found. AMARA'S has become my go-to for everything.",
    author: "Maria Santos",
    role: "Nail Tech, Luxe Nails Studio",
    rating: 5,
  },
  {
    id: "2",
    quote:
      "Fast shipping and the manicure set is exactly what I needed to go professional. My clients love the results.",
    author: "Jasmine Chen",
    role: "Freelance Nail Artist",
    rating: 5,
  },
  {
    id: "3",
    quote:
      "Cuticle oil and nail strengthener changed the game for my nail health. I recommend these to all my clients.",
    author: "Diana Roberts",
    role: "Owner, Nail Haven",
    rating: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <span className={styles.stars} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={i < rating ? styles.starFilled : styles.starEmpty}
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

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = TESTIMONIALS[index];

  return (
    <section className={styles.section} aria-labelledby="testimonials-heading">
      <div className={styles.container}>
        <ScrollReveal type="fadeUp">
          <div className={styles.header}>
            <h2 id="testimonials-heading" className={styles.heading}>
              What Nail Techs Say
            </h2>
            <p className={styles.subheading}>
              Trusted by professionals across the industry
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal type="fadeUp">
          <div className={styles.slider}>
            <blockquote className={styles.quote}>
              <p className={styles.text}>&ldquo;{t.quote}&rdquo;</p>
              <StarRating rating={t.rating} />
              <footer className={styles.author}>
                <cite className={styles.name}>{t.author}</cite>
                <span className={styles.role}>{t.role}</span>
              </footer>
            </blockquote>

            <div className={styles.nav}>
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
                  onClick={() => setIndex(i)}
                  aria-label={`View testimonial ${i + 1}`}
                  aria-current={i === index}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
