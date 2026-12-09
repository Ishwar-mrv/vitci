import { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import ContactFormClientWrapper from "@/features/contact/components/ContactFormClientWrapper";
import InteractiveMap from "@/components/InteractiveMap";
import { buildBreadcrumbJsonLd, buildSocialMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Vision IT Computer Institute, Shubham Gift Gallery, 2nd Floor, Kadampara Chowk, Pratappur, Surajpur (C.G.). Call 8103170595 or 9301221630.",
  alternates: {
    canonical: "/contact",
  },
  ...buildSocialMetadata({
    title: "Contact Us",
    description:
      "Contact Vision IT Computer Institute, Shubham Gift Gallery, 2nd Floor, Kadampara Chowk, Pratappur, Surajpur (C.G.). Call 8103170595 or 9301221630.",
    url: `${SITE_URL}/contact`,
  }),
};

const WHATSAPP_NUMBER = "918103170595";
const PHONE_NUMBER = "+91 81031 70595";
const PHONE_NUMBER_2 = "+91 93012 21630";
const INFO_EMAIL = "info@visionitinstitute.com";
const ADDRESS = "Vision IT Computer Institute, Shubham Gift Gallery, 2nd Floor, Kadampara Chowk, Pratappur, Surajpur (C.G.) - 497223";

// 🔹 Upgraded InfoCard with ReactNode for SVG icons
function InfoCard({
  icon,
  title,
  value,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="group flex items-start gap-3.5 p-4 bg-white rounded-xl shadow-sm border border-slate-200/80 hover:shadow-lg hover:-translate-y-0.5 hover:border-blue-200 transition-all duration-300">
      <div className="w-9 h-9 bg-slate-50 text-slate-700 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-normal text-blue-700 uppercase tracking-widest mb-0.5">{title}</p>
        <p className="text-slate-950 font-normal text-xs md:text-sm leading-relaxed">{value}</p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl">
      {content}
    </a>
  ) : (
    content
  );
}

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <main className="flex-col w-full bg-slate-50 min-h-screen pb-16 md:pb-24 overflow-x-hidden font-normal text-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero Section */}
      <section className="relative bg-white text-slate-950 rounded-b-3xl overflow-hidden pt-20 md:pt-24 pb-12 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80 shadow-sm">
        {/* Soft Background Gradients */}
        <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-blue-50/80 via-white to-white pointer-events-none" />
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute top-48 -left-32 w-[400px] h-[400px] bg-indigo-100/40 rounded-full blur-[80px] pointer-events-none" />

        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-normal text-slate-950 tracking-tight mb-4 leading-tight animate-in fade-in slide-in-from-bottom-6 duration-700">
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Touch</span>
          </h1>

          <p className="text-sm md:text-base text-slate-950 max-w-2xl mx-auto leading-relaxed font-normal animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
            Have questions about our courses? Want to enroll? We'd love to hear from you. Reach out and we'll respond promptly.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-10 md:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">

          {/* Left: Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-xl font-normal text-slate-950 mb-2 tracking-tight">Contact Information</h2>
              <p className="text-slate-950 text-xs md:text-sm leading-relaxed font-normal">
                Reach us via phone, email, or visit us directly at our institute in Pratappur.
              </p>
            </div>

            <div className="space-y-3">
              <InfoCard
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>}
                title="Primary Phone"
                value={PHONE_NUMBER}
                href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
              />
              <InfoCard
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>}
                title="Secondary Phone"
                value={PHONE_NUMBER_2}
                href={`tel:${PHONE_NUMBER_2.replace(/\s/g, "")}`}
              />
              <InfoCard
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>}
                title="Email"
                value={INFO_EMAIL}
                href={`mailto:${INFO_EMAIL}`}
              />
              <InfoCard
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>}
                title="Address"
                value={ADDRESS}
              />
              <InfoCard
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>}
                title="Hours & Batch Timings"
                value="Mon – Sat: 8:00 AM – 4:00 PM (Batches: 8–10 AM, 10–12 PM, 12–2 PM, 2–4 PM)"
              />
              <InfoCard
                icon={<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>}
                title="Instagram"
                value="@visionitinstitute"
                href="https://instagram.com/visionitinstitute"
              />
              <InfoCard
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>}
                title="Facebook"
                value="@visionitinstitute"
                href="https://facebook.com/visionitinstitute"
              />
            </div>

            {/* Quick Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full h-11 bg-[#25D366] hover:bg-[#20bd5a] text-white font-normal text-sm rounded-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 outline-none"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.463 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                Chat on WhatsApp
              </a>
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                className="flex items-center justify-center gap-2 w-full h-11 bg-white text-slate-950 hover:text-blue-700 hover:bg-slate-50 font-normal text-sm rounded-xl shadow-sm border border-slate-300 hover:border-blue-200 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 outline-none"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                Call Us Now
              </a>
            </div>
          </div>

          {/* Right: Form Area */}
          <div className="lg:col-span-3 bg-white p-6 md:p-8 rounded-2xl shadow-xl shadow-slate-200/40 border border-slate-100">
            <h2 className="text-xl font-normal text-slate-950 mb-2 tracking-tight">Send Us a Message</h2>
            <p className="text-slate-950 text-xs md:text-sm mb-6 font-normal">Fill out the form below and our team will get back to you within 24 hours.</p>
            <ContactFormClientWrapper />
          </div>
        </div>
      </section>

      {/* Embedded Map */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pb-10">
        <InteractiveMap />
      </section>

      {/* Bottom CTA */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl pt-10 md:pt-16">
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl">
          {/* Dark Mode Gradients for CTA */}
          <div className="absolute -right-24 -top-24 w-72 h-72 bg-blue-600/30 rounded-full blur-[80px]" />
          <div className="absolute -left-24 -bottom-24 w-72 h-72 bg-indigo-600/30 rounded-full blur-[80px]" />

          <div className="relative z-10">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-normal text-white mb-3 tracking-tight">Ready to Start Learning?</h2>
            <p className="text-white text-sm md:text-base mb-6 max-w-lg mx-auto leading-relaxed font-normal">
              Join Vision IT and take the first step toward a successful tech career today. Expert mentorship awaits.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Button href="/inquiry" className="w-full sm:w-auto px-6 h-11 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 rounded-full font-normal text-sm transition-all duration-300">
                Apply Now
              </Button>
              <Button
                href="/courses"
                className="w-full sm:w-auto px-6 h-11 rounded-full bg-white/10 text-white border-slate-700 hover:bg-white/20 hover:border-slate-600 font-normal text-sm backdrop-blur-md transition-all duration-300"
              >
                Browse Courses
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}