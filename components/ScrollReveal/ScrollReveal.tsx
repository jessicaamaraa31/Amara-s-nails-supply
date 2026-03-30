"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import styles from "./ScrollReveal.module.css";

export type RevealType = "fadeUp" | "fadeLeft" | "fadeRight" | "scale" | "blur";

interface ScrollRevealProps {
  children: ReactNode;
  type?: RevealType;
  delay?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  type = "fadeUp",
  delay = 0,
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const style: React.CSSProperties = { transitionDelay: `${delay}ms` };

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${styles[type]} ${isVisible ? styles.visible : ""} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
