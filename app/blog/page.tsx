import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SmartLink } from "@/components/ui/SmartLink";
import fs from "fs";
import path from "path";
import Image from "next/image";
import { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildSocialMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Computer Education & Career Blog",
  description: "Computer education updates, course guidance, career tips, and announcements from Vision IT Computer Institute in Pratappur.",
  alternates: {
    canonical: "/blog",
  },
  ...buildSocialMetadata({
    title: "Computer Education & Career Blog",
    description: "Computer education updates, course guidance, career tips, and announcements from Vision IT Computer Institute in Pratappur.",
    url: `${SITE_URL}/blog`,
  }),
};

export const revalidate = 3600;

async function getBlogs() {
  const blogsFilePath = path.join(process.cwd(), "features", "blog", "data", "blogs.json");
  try {
    if (fs.existsSync(blogsFilePath)) {
      const fileData = fs.readFileSync(blogsFilePath, "utf-8");
      return JSON.parse(fileData);
    }
  } catch (e) {
    console.error("Error loading blogs from JSON:", e);
  }
  return [];
}

export default async function BlogListingPage() {
  const blogsList = await getBlogs();

  // Sort blogs: latest first based on published_at or created_at
  const sortedBlogs = [...blogsList]
    .filter((blog: any) => blog.is_published !== false)
    .sort((a: any, b: any) => {
      const dateA = new Date(a.published_at || a.created_at || 0).getTime();
      const dateB = new Date(b.published_at || b.created_at || 0).getTime();
      return dateB - dateA;
    });

  const blogCollectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Vision IT Computer Education & Career Blog",
    url: `${SITE_URL}/blog`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: sortedBlogs.map((blog: any, idx: number) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}/blog/${blog.slug}`,
        name: blog.title,
      })),
    },
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <main className="w-full bg-gray-50 pb-32 min-h-screen overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogCollectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Header */}
      <section className="bg-white pt-24 pb-16 border-b relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-normal text-slate-950 mb-4 tracking-tight">
            Our <span className="text-blue-600">Blog</span>
          </h1>

          <p className="text-sm md:text-base text-slate-950 max-w-2xl mx-auto leading-relaxed font-normal">
            Latest tech trends, tutorials, and success stories.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 md:pt-10">

        {sortedBlogs.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl shadow border max-w-2xl mx-auto">
            <span className="text-4xl block mb-3">✍️</span>
            <h2 className="text-lg md:text-xl font-normal text-slate-950 mb-2">
              No blogs published yet.
            </h2>
            <p className="text-sm text-slate-950 font-normal">
              Check back later for updates.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

            {sortedBlogs.map((blog: any) => (
              <SmartLink href={`/blog/${blog.slug}`} key={blog.id} className="block group">
                <Card className="hover:-translate-y-2 hover:shadow-xl border border-slate-200 transition-all duration-300 flex flex-col overflow-hidden rounded-2xl h-full bg-white">
                  {blog.image_url && (
                    <div className="relative w-full h-44 overflow-hidden">
                      <Image
                        src={blog.image_url}
                        alt={blog.title}
                        fill
                        loading="lazy"
                        decoding="async"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  )}

                  <CardHeader className="p-5 pb-3">
                    <span className="text-[11px] text-blue-700 mb-1.5 font-normal">
                      {blog.published_at || blog.created_at
                        ? new Date(blog.published_at || blog.created_at).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })
                        : "Recent"}
                    </span>

                    <CardTitle className="group-hover:text-blue-700 transition-colors text-base md:text-lg font-normal text-slate-950 leading-snug">{blog.title}</CardTitle>
                  </CardHeader>

                  <CardContent className="px-5 pb-5 pt-0 flex flex-col flex-grow">
                    <p className="text-slate-950 mb-4 flex-grow text-xs md:text-sm leading-relaxed font-normal">
                      {blog.excerpt || "Read this article to learn more."}
                    </p>

                    <span className="text-blue-700 font-normal text-xs mt-auto inline-flex items-center gap-1">
                      Read Article
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.0" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </span>
                  </CardContent>
                </Card>
              </SmartLink>
            ))}

          </div>
        )}

      </section>
    </main>
  );
}