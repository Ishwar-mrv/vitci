"use client";

import React, { useEffect, useRef, useState } from "react";

interface LazySectionProps {
  children: React.ReactNode;
  minHeight?: number | string;
  rootMargin?: string;
  className?: string;
}

/**
 * Defers mounting heavy below-the-fold UI (maps, embeds, galleries, widgets)
 * until the container enters or approaches the visible viewport.
 */
export function LazySection({
  children,
  minHeight = 240,
  rootMargin = "150px 0px",
  className = "",
}: LazySectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isVisible) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible, rootMargin]);

  if (isVisible) {
    return <>{children}</>;
  }

  return (
    <div
      ref={containerRef}
      style={{ minHeight }}
      className={`w-full rounded-2xl bg-slate-100/60 animate-pulse ${className}`}
      aria-hidden="true"
    />
  );
}
