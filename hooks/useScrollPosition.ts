"use client";

import { useEffect, useState } from "react";

export function useScrollPosition(threshold = 500) {
  const [pastThreshold, setPastThreshold] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setPastThreshold(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return pastThreshold;
}
