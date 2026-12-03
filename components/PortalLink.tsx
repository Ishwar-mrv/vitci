"use client";

import React, { useEffect, useState } from "react";
import { getLearnAppUrl } from "@/lib/app-url";

interface PortalLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  className?: string;
  path?: string;
}

export function PortalLink({ children, className, path = "", ...props }: PortalLinkProps) {
  const [targetUrl, setTargetUrl] = useState<string>(() => {
    const base = getLearnAppUrl();
    return path ? `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}` : base;
  });

  useEffect(() => {
    const base = getLearnAppUrl();
    setTargetUrl(path ? `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}` : base);
  }, [path]);

  return (
    <a
      href={targetUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...props}
    >
      {children}
    </a>
  );
}
