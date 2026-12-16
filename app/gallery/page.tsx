import { Metadata } from "next";
import fs from "fs";
import path from "path";
import { unstable_cache } from "next/cache";
import GalleryGridClientWrapper from "@/features/gallery/components/GalleryGridClientWrapper";
import { buildBreadcrumbJsonLd, buildSocialMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Photo Gallery & Institute Life",
  description: "Explore photos of classroom sessions, computer lab practicals, celebrations, and student activities at Vision IT Computer Institute, Pratappur.",
  alternates: {
    canonical: "/gallery",
  },
  ...buildSocialMetadata({
    title: "Photo Gallery & Institute Life",
    description: "Explore photos of classroom sessions, computer lab practicals, celebrations, and student activities at Vision IT Computer Institute, Pratappur.",
    url: `${SITE_URL}/gallery`,
  }),
};

export const revalidate = 3600;

const getGalleryImages = unstable_cache(
  async () => {
    const galleryFilePath = path.join(process.cwd(), "features", "gallery", "data", "gallery.json");
    try {
      if (fs.existsSync(galleryFilePath)) {
        const fileData = fs.readFileSync(galleryFilePath, "utf-8");
        return JSON.parse(fileData);
      }
    } catch (e) {
      console.error("Error loading gallery from JSON:", e);
    }
    return [];
  },
  ["gallery-images"],
  { revalidate: 3600, tags: ["gallery"] }
);

export default async function GalleryPage() {
  const images = await getGalleryImages();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
  ]);

  return (
    <main className="flex-col w-full bg-slate-50 pb-16 md:pb-24 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Enhanced Hero Section */}
      <section className="relative bg-white pt-20 md:pt-24 pb-10 md:pb-12 border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl sm:text-3xl font-normal text-slate-950 tracking-tight mb-3">
            Campus Gallery
          </h1>

          <p className="text-sm md:text-base text-slate-700 max-w-2xl mx-auto leading-relaxed font-normal">
            A glimpse into the vibrant life at Vision IT Computer Institute — events, workshops, achievements, and more.
          </p>

          {/* Photo Count Badge */}
          {images && images.length > 0 && (
            <div className="mt-4 flex justify-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 font-normal text-xs">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.0" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                </svg>
                {images.length} photos
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Gallery Grid Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 lg:pt-10">
        <GalleryGridClientWrapper images={images} />
      </section>
    </main>
  );
}