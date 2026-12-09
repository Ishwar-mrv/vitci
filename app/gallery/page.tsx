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
      <section className="relative bg-white pt-20 md:pt-24 pb-12 border-b border-slate-200/80 overflow-hidden">
        {/* Soft Background Gradients */}
        <div className="absolute top-0 left-0 right-0 h-[400px] bg-gradient-to-b from-slate-50 via-white to-white pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-[400px] h-[400px] bg-blue-100/50 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute top-32 -left-24 w-[300px] h-[300px] bg-indigo-100/40 rounded-full blur-[80px] pointer-events-none" />

        <div className="container mx-auto px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-normal text-slate-950 tracking-tight mb-4 animate-in fade-in slide-in-from-bottom-6 duration-700">
            Campus <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Gallery</span>
          </h1>

          <p className="text-sm md:text-base text-slate-950 max-w-2xl mx-auto leading-relaxed font-normal animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
            A glimpse into the vibrant life at Vision IT Computer Institute — events, workshops, achievements, and more.
          </p>

          {/* Photo Count Badge */}
          {images && images.length > 0 && (
            <div className="mt-4 flex justify-center animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-950 font-normal text-xs shadow-sm backdrop-blur-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.0" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                </svg>
                {images.length} Photos Available
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Gallery Grid Section */}
      <section className="container mx-auto px-6 lg:px-8 pt-8 lg:pt-10 relative z-10">
        <GalleryGridClientWrapper images={images} />
      </section>
    </main>
  );
}