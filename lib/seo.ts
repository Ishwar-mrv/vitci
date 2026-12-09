import type { Metadata } from "next";

export const SITE_URL = "https://www.visionitinstitute.com";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SITE_NAME = "Vision IT Computer Institute";

export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Vision IT Computer Institute, Pratappur",
};

interface SocialMetadataOptions {
  title: string;
  description: string;
  url: string;
  imageUrl?: string;
  imageAlt?: string;
  type?: "website" | "article";
}

/**
 * Builds consistent Open Graph and Twitter metadata so page-level overrides
 * never drop the default preview image or site metadata.
 */
export function buildSocialMetadata({
  title,
  description,
  url,
  imageUrl,
  imageAlt,
  type = "website",
}: SocialMetadataOptions): Pick<Metadata, "openGraph" | "twitter"> {
  const image = imageUrl
    ? {
        url: imageUrl,
        width: 1200,
        height: 630,
        alt: imageAlt || title,
      }
    : DEFAULT_OG_IMAGE;

  return {
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      type,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

interface CourseSchemaOptions {
  name: string;
  description: string;
  slug: string;
  durationIso: string;
  inLanguage?: string;
  price: string;
}

/**
 * Builds a schema.org Course JSON-LD object linked to the main organization entity.
 */
export function buildCourseJsonLd({
  name,
  description,
  slug,
  durationIso,
  inLanguage = "hi",
  price,
}: CourseSchemaOptions) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description,
    url: `${SITE_URL}/courses/${slug}`,
    provider: {
      "@type": "EducationalOrganization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      url: SITE_URL,
    },
    timeRequired: durationIso,
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Offline",
      courseWorkload: durationIso,
      inLanguage,
    },
    offers: {
      "@type": "Offer",
      price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      category: "Paid",
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/**
 * Builds a schema.org BreadcrumbList JSON-LD object from relative paths.
 */
export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${SITE_URL}${item.path}`,
    })),
  };
}
