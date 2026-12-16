import type { Metadata } from "next";
import { GraduationCap, Laptop, Mail, PhoneCall, UserRound } from "lucide-react";
import {
  buildBreadcrumbJsonLd,
  buildSocialMetadata,
  ORGANIZATION_ID,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Geeta - Faculty at Vision IT Computer Institute",
  description:
    "Meet Geeta, a faculty member at Vision IT Computer Institute in Pratappur, Surajpur (C.G.), supporting practical computer education.",
  alternates: {
    canonical: "/faculty/geeta",
  },
  ...buildSocialMetadata({
    title: "Geeta - Faculty at Vision IT Computer Institute",
    description:
      "Meet Geeta, a faculty member at Vision IT Computer Institute in Pratappur, Surajpur (C.G.).",
    url: `${SITE_URL}/faculty/geeta`,
  }),
};

export const revalidate = 3600;

export default function GeetaFacultyPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Geeta", path: "/faculty/geeta" },
  ]);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Geeta",
    jobTitle: "Faculty Member",
    worksFor: {
      "@id": ORGANIZATION_ID,
      "@type": "EducationalOrganization",
      name: "Vision IT Computer Institute",
      url: SITE_URL,
    },
    url: `${SITE_URL}/faculty/geeta`,
    email: "geeta@visionitinstitute.com",
  };

  const faqs = [
    {
      q: "Who is Geeta at Vision IT Computer Institute?",
      a: "Geeta is a faculty member at Vision IT Computer Institute in Pratappur, Surajpur (Chhattisgarh).",
    },
    {
      q: "What kind of computer training is offered by the institute?",
      a: "Vision IT offers offline computer courses including Agentic AI, Web Development, BCC, DCA, ADCA, MDCA, PGDCA, Tally Prime with GST, and School Computer Tuition.",
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: {
        "@type": "Answer",
        text: a,
      },
    })),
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="bg-white border-b border-slate-200/80 pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="text-[11px] font-normal uppercase tracking-wider text-blue-700">
            Faculty Profile
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-normal text-slate-950 tracking-tight">
            Geeta
          </h1>
          <p className="text-slate-700 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Faculty Member, Vision IT Computer Institute
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <section className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-blue-100 bg-blue-50 text-blue-700 shadow-sm shrink-0 flex items-center justify-center">
              <UserRound className="w-16 h-16" aria-hidden="true" />
            </div>
            <div className="space-y-3 text-center sm:text-left">
              <h2 className="text-2xl sm:text-3xl font-normal text-slate-950">
                Geeta
              </h2>
              <p className="text-sm font-normal text-blue-700">
                Faculty Member
              </p>
              <a
                href="mailto:geeta@visionitinstitute.com"
                className="inline-flex items-center gap-2 text-sm text-blue-700 hover:text-blue-800 transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                geeta@visionitinstitute.com
              </a>
              <p className="text-sm sm:text-base text-slate-950 leading-relaxed">
                Geeta is a faculty member at Vision IT Computer Institute, Pratappur. She is part of the institute team focused on practical computer learning and student support.
              </p>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-3">
            <GraduationCap className="w-6 h-6 text-blue-700" />
            <h2 className="text-lg font-normal text-slate-950">Student-Focused Teaching</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Support for learners through clear explanations, practical practice, and local Hindi-medium instruction.
            </p>
          </div>
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-3">
            <Laptop className="w-6 h-6 text-blue-700" />
            <h2 className="text-lg font-normal text-slate-950">Practical Computer Learning</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Learning at the institute emphasizes hands-on computer lab practice alongside course concepts.
            </p>
          </div>
        </section>

        <section className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <h2 className="text-xl sm:text-2xl font-normal text-slate-950">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map(({ q, a }, idx) => (
              <details key={idx} className="group border border-slate-200 rounded-2xl overflow-hidden bg-slate-50">
                <summary className="cursor-pointer list-none px-5 py-4 text-sm sm:text-base text-slate-950 flex items-center justify-between">
                  <span>{q}</span>
                  <span className="ml-3 text-blue-700 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="px-5 pb-4 text-sm text-slate-700 leading-relaxed border-t border-slate-200 bg-white pt-3">
                  {a}
                </p>
              </details>
            ))}
          </div>
        </section>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="/courses"
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm text-white hover:bg-blue-700 transition-colors"
          >
            View Computer Courses
          </a>
          <a
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm text-slate-950 hover:border-blue-300 hover:text-blue-700 transition-colors"
          >
            <PhoneCall className="w-4 h-4" />
            Contact Institute
          </a>
        </div>
      </div>
    </main>
  );
}
