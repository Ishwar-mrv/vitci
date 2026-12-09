"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { ComponentProps, useCallback } from "react";

const prefetchedRoutes = new Set<string>();

type SmartLinkProps = Omit<ComponentProps<typeof Link>, "prefetch"> & {
  prefetch?: boolean;
};

/**
 * Navigation link that avoids eager background prefetching of every visible link.
 * Prefetches only the specific target page on user intent (hover, touch, or focus).
 */
export function SmartLink({
  href,
  target,
  onMouseEnter,
  onTouchStart,
  onFocus,
  prefetch = false,
  ...props
}: SmartLinkProps) {
  const router = useRouter();

  const triggerPrefetch = useCallback(() => {
    if (target === "_blank") return;
    const url = typeof href === "string" ? href : href?.pathname;
    if (!url || !url.startsWith("/") || prefetchedRoutes.has(url)) return;

    prefetchedRoutes.add(url);
    router.prefetch(url);
  }, [href, target, router]);

  return (
    <Link
      href={href}
      target={target}
      prefetch={prefetch}
      onMouseEnter={(e) => {
        triggerPrefetch();
        onMouseEnter?.(e);
      }}
      onTouchStart={(e) => {
        triggerPrefetch();
        onTouchStart?.(e);
      }}
      onFocus={(e) => {
        triggerPrefetch();
        onFocus?.(e);
      }}
      {...props}
    />
  );
}
