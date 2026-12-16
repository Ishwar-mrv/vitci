import type { MetadataRoute } from "next";
import fs from "fs";
import path from "path";
import { SITE_URL } from "@/lib/seo";

interface SitemapBlogEntry {
  slug: string;
  is_published?: boolean;
  published_at?: string;
  created_at?: string;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUpdateDate = new Date("2026-12-08");

  const staticRoutes: Array<{ path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }> = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/courses", priority: 0.9, changeFrequency: "weekly" },
    { path: "/courses/bcc", priority: 0.9, changeFrequency: "monthly" },
    { path: "/courses/dca", priority: 0.9, changeFrequency: "monthly" },
    { path: "/courses/adca", priority: 0.9, changeFrequency: "monthly" },
    { path: "/courses/mdca", priority: 0.9, changeFrequency: "monthly" },
    { path: "/courses/pgdca", priority: 0.9, changeFrequency: "monthly" },
    { path: "/courses/tally", priority: 0.9, changeFrequency: "monthly" },
    { path: "/courses/school-tuition", priority: 0.9, changeFrequency: "monthly" },
    { path: "/courses/web-development", priority: 0.9, changeFrequency: "monthly" },
    { path: "/courses/agentic-ai", priority: 0.9, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/faculty", priority: 0.8, changeFrequency: "monthly" },
    { path: "/faculty/ishwar-singh", priority: 0.7, changeFrequency: "monthly" },
    { path: "/faculty/sunita", priority: 0.7, changeFrequency: "monthly" },
    { path: "/faculty/geeta", priority: 0.7, changeFrequency: "monthly" },
    { path: "/learn", priority: 0.8, changeFrequency: "monthly" },
    { path: "/gallery", priority: 0.7, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/inquiry", priority: 0.8, changeFrequency: "monthly" },
    { path: "/verify", priority: 0.7, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
    { path: "/refund", priority: 0.3, changeFrequency: "yearly" },
  ];

  const staticUrls: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: siteUpdateDate,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  let blogUrls: MetadataRoute.Sitemap = [];
  try {
    const blogsFilePath = path.join(process.cwd(), "features", "blog", "data", "blogs.json");
    if (fs.existsSync(blogsFilePath)) {
      const fileData = fs.readFileSync(blogsFilePath, "utf-8");
      const blogs: SitemapBlogEntry[] = JSON.parse(fileData);
      blogUrls = blogs
        .filter((blog) => blog.is_published !== false)
        .map((blog) => ({
          url: `${SITE_URL}/blog/${blog.slug}`,
          lastModified: blog.published_at
            ? new Date(blog.published_at)
            : blog.created_at
              ? new Date(blog.created_at)
              : siteUpdateDate,
          changeFrequency: "monthly" as const,
          priority: 0.7,
        }));
    }
  } catch (error) {
    console.error("Error reading blogs for sitemap:", error);
  }

  return [...staticUrls, ...blogUrls];
}
