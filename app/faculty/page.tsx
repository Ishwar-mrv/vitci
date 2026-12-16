import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GraduationCap, PhoneCall, UserRound } from "lucide-react";

export const metadata: Metadata = {
  title: "Faculty",
  description:
    "Meet the faculty and team members of Vision IT Computer Institute in Pratappur.",
  alternates: {
    canonical: "/faculty",
  },
};

export default function FacultyPage() {
  return (
    <main className="w-full min-h-screen bg-[#f8fafd] text-slate-950 pb-24 font-normal">
      <section className="bg-white border-b border-slate-200/80 pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <span className="text-[11px] font-normal uppercase tracking-wider text-blue-700">
            Our Team
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-normal text-slate-950 tracking-tight">
            Faculty
          </h1>
          <p className="text-slate-700 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Meet the people supporting practical computer education at Vision IT Computer Institute.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            href="/faculty/ishwar-singh"
            className="group bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl bg-slate-100">
              <Image
                src="/faculty/ishwar.jpg"
                alt="Ishwar Singh"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="px-2 pt-5 pb-2 space-y-1">
              <h2 className="text-xl font-normal text-slate-950 group-hover:text-blue-700 transition-colors">
                Ishwar Singh
              </h2>
              <p className="text-sm font-medium text-blue-700">Director</p>
            </div>
          </Link>

          <Link
            href="/faculty/sunita"
            className="group bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl bg-slate-100">
              <Image
                src="/faculty/sunita.jpg"
                alt="Sunita"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="px-2 pt-5 pb-2 space-y-1">
              <h2 className="text-xl font-normal text-slate-950 group-hover:text-blue-700 transition-colors">
                Sunita
              </h2>
              <p className="text-sm font-medium text-blue-700">Faculty Member</p>
            </div>
          </Link>

          <Link
            href="/faculty/geeta"
            className="group bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl border border-slate-200 bg-blue-50 text-blue-700 flex items-center justify-center">
              <UserRound className="w-20 h-20 transition-transform duration-500 group-hover:scale-105" aria-hidden="true" />
            </div>
            <div className="px-2 pt-5 pb-2 space-y-1">
              <h2 className="text-xl font-normal text-slate-950 group-hover:text-blue-700 transition-colors">
                Geeta
              </h2>
              <p className="text-sm font-medium text-blue-700">Faculty Member</p>
            </div>
          </Link>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link
            href="/courses"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm text-white hover:bg-blue-700 transition-colors"
          >
            <GraduationCap className="w-4 h-4" />
            View Computer Courses
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm text-slate-950 hover:border-blue-300 hover:text-blue-700 transition-colors"
          >
            <PhoneCall className="w-4 h-4" />
            Contact Institute
          </Link>
        </div>
      </div>
    </main>
  );
}
