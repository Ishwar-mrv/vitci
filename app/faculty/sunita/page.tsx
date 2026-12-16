import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GraduationCap, Laptop, Mail, PhoneCall } from "lucide-react";
import {
  buildBreadcrumbJsonLd,
  buildSocialMetadata,
  ORGANIZATION_ID,
  SITE_URL,
} from "@/lib/seo";

const pageUrl = `${SITE_URL}/faculty/sunita`;
const pageTitle = "Sunita - Faculty at Vision IT Computer Institute";
const description =
  "Meet Sunita, a faculty member at Vision IT Computer Institute in Pratappur.";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: {
    canonical: "/faculty/sunita",
  },
  ...buildSocialMetadata({
    title: pageTitle,
    description,
    url: pageUrl,
  }),
};

export const revalidate = 3600;

export default function SunitaFacultyPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Faculty", path: "/faculty" },
    { name: "Sunita", path: "/faculty/sunita" },
  ]);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sunita",
    jobTitle: "Faculty Member",
    worksFor: {
      "@id": ORGANIZATION_ID,
      "@type": "EducationalOrganization",
      name: "Vision IT Computer Institute",
      url: SITE_URL,
    },
    url: pageUrl,
    image: `${SITE_URL}/faculty/sunita.jpg`,
    email: "sunita@visionitinstitute.com",
  };

  return (
    <main className="w-full min-h-screen bg-[#f8fafd] text-slate-950 pb-24 font-normal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <section className="bg-white border-b border-slate-200/80 pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="text-[11px] font-normal uppercase tracking-wider text-blue-700">
            Faculty Profile
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-normal text-slate-950 tracking-tight">
            Sunita
          </h1>
          <p className="text-slate-700 text-base sm:text-lg max-w-2xl mx-auto">
            Faculty Member, Vision IT Computer Institute
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <section className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="relative w-40 h-48 sm:w-48 sm:h-56 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm shrink-0">
              <Image
                src="/faculty/sunita.jpg"
                alt="Sunita, Faculty Member"
                fill
                sizes="(max-width: 640px) 160px, 192px"
                className="object-cover object-top"
              />
            </div>
            <div className="space-y-3 text-center sm:text-left">
              <h2 className="text-2xl sm:text-3xl font-normal text-slate-950">
                Sunita
              </h2>
              <p className="text-sm font-normal text-blue-700">
                Faculty Member
              </p>
              <a
                href="mailto:sunita@visionitinstitute.com"
                className="inline-flex items-center gap-2 text-sm text-blue-700 hover:text-blue-800 transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                sunita@visionitinstitute.com
              </a>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Sunita is part of the faculty team at Vision IT Computer
                Institute, supporting learners as they build practical
                computer skills.
              </p>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-3">
            <GraduationCap className="w-6 h-6 text-blue-700" />
            <h2 className="text-lg font-normal text-slate-950">
              Student Support
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Encouraging learners through their computer education journey at
              the institute.
            </p>
          </div>
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-3">
            <Laptop className="w-6 h-6 text-blue-700" />
            <h2 className="text-lg font-normal text-slate-950">
              Practical Learning
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Supporting hands-on learning as students practice computer
              skills.
            </p>
          </div>
        </section>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/courses"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm text-white hover:bg-blue-700 transition-colors"
          >
            View Computer Courses
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm text-slate-950 hover:border-blue-300 hover:text-blue-700 transition-colors"
          >
            <PhoneCall className="w-4 h-4" />
            Contact Institute
          </Link>
          <Link
            href="/faculty"
            className="inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm text-blue-700 hover:bg-blue-50 transition-colors"
          >
            All Faculty
          </Link>
        </div>
      </div>
    </main>
  );
}
