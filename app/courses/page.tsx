import type { Metadata } from "next";
import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import { CheckCircle2, PhoneCall, HelpCircle } from "lucide-react";
import { buildBreadcrumbJsonLd, buildSocialMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Computer Courses in Pratappur (BCC, DCA, ADCA, PGDCA)",
  description: "Explore 7 computer courses at Vision IT Pratappur: BCC (3 months), DCA, ADCA (12 months), MDCA (18 months), PGDCA (12 months), Tally Prime with GST, and School Tuition (Class 6-11). Offline classes, 70% practical.",
  alternates: {
    canonical: "/courses",
  },
  ...buildSocialMetadata({
    title: "Computer Courses in Pratappur (BCC, DCA, ADCA, PGDCA)",
    description: "Explore 7 computer courses at Vision IT Pratappur: BCC (3 months), DCA, ADCA (12 months), MDCA (18 months), PGDCA (12 months), Tally Prime with GST, and School Tuition (Class 6-11). Offline classes, 70% practical.",
    url: `${SITE_URL}/courses`,
  }),
};

export default function CoursesPage() {
  const courses = [
    {
      title: "Basic Computer Course (BCC)",
      badge: "3 Months • Beginner",
      duration: "3 Months",
      mode: "Offline Lab",
      price: "₹2,999",
      eligibility: "Minimum 8th Pass",
      imageSrc: "/courses/bcc.png",
      detailsHref: "/courses/bcc",
      applyHref: "/inquiry?courseId=197f7c89-e410-4768-8b49-567b4b4e3e9e",
      description: "Computer fundamentals, Windows, English/Hindi typing, MS Word, Excel, PowerPoint, internet and basic AI tools."
    },
    {
      title: "Diploma in Computer Applications (DCA)",
      badge: "12 Months • Diploma",
      duration: "12 Months",
      mode: "Offline Lab",
      price: "₹13,999",
      eligibility: "Minimum 12th Pass",
      imageSrc: "/courses/dca.png",
      detailsHref: "/courses/dca",
      applyHref: "/inquiry?courseId=38fdc235-f7b5-4628-9d72-41c9ff2eabd8",
      description: "MS Office, C language programming, DBMS database, HTML/CSS web page, Tally Prime accounting, GST billing, and internet safety."
    },
    {
      title: "Advanced Diploma in Computer Applications (ADCA)",
      badge: "12 Months • Advanced Diploma",
      duration: "12 Months",
      mode: "Offline Lab",
      price: "₹14,999",
      eligibility: "Minimum 10th / 12th Pass",
      imageSrc: "/courses/adca.png",
      detailsHref: "/courses/adca",
      applyHref: "/inquiry?courseId=2fc69f17-e7a0-4bde-b995-8cbda1e2e55b",
      description: "Advanced MS Office, DTP (Photoshop, CorelDRAW, PageMaker), C/C++ basics, web static pages, Tally Prime with GST, and typing."
    },
    {
      title: "Master Diploma in Computer Applications (MDCA)",
      badge: "18 Months • Master Diploma",
      duration: "18 Months",
      mode: "Offline Lab",
      price: "₹15,999",
      eligibility: "Minimum 12th Pass",
      imageSrc: "/courses/mdca.png",
      detailsHref: "/courses/mdca",
      applyHref: "/inquiry?courseId=mdca",
      description: "Extensive master diploma covering complete MS Office, DTP (Photoshop, CorelDRAW, PageMaker), Tally Prime with GST, C/C++ programming, SQL databases, and web design."
    },
    {
      title: "Post Graduate Diploma in Computer Applications (PGDCA)",
      badge: "12 Months • Post Graduate",
      duration: "12 Months",
      mode: "Offline Lab",
      price: "₹16,999",
      eligibility: "Graduation (Any Stream)",
      imageSrc: "/courses/pgdca.png",
      detailsHref: "/courses/pgdca",
      applyHref: "/inquiry?courseId=f9004121-1274-4b57-8179-ccc8365864b9",
      description: "Advanced computing, C++ object oriented programming, database architecture, HTML/CSS web design, Tally Prime, and cybersecurity basics."
    },
    {
      title: "Tally Prime with GST",
      badge: "3 Months • Accounting",
      duration: "3 Months",
      mode: "Offline Lab",
      price: "₹4,499",
      eligibility: "10th / 12th Pass",
      imageSrc: "/courses/tally.png",
      detailsHref: "/courses/tally",
      applyHref: "/inquiry?courseId=tally-prime-gst",
      description: "Hands-on accounting in Tally Prime, company setup, ledger creation, day-to-day vouchers, inventory management, and GST tax invoice billing."
    },
    {
      title: "School Computer Tuition (Class 6th – 11th)",
      badge: "Monthly Batch • School",
      duration: "Monthly Batches",
      mode: "Offline Lab",
      price: "₹599 / mo",
      eligibility: "Class 6th to 11th Students",
      imageSrc: "/courses/sct.png",
      detailsHref: "/courses/school-tuition",
      applyHref: "/inquiry?courseId=school-tuition",
      description: "School syllabus support, typing skills, MS Office, homework guidance, computer basics, and practical lab training."
    },
  ];

  const coursesListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Computer Courses at Vision IT Computer Institute, Pratappur",
    itemListElement: courses.map((course, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: course.title,
      url: `${SITE_URL}${course.detailsHref}`,
    })),
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
  ]);

  return (
    <main className="w-full bg-[#f8fafd] min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(coursesListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Header Banner */}
      <section className="bg-white border-b border-slate-200/80 pt-28 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-normal text-slate-950 tracking-tight mb-4">
            Computer Courses in Pratappur
          </h1>
          <p className="text-slate-950 text-sm sm:text-base md:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
            Vision IT offers 7 practical, offline computer courses with hands-on lab training: BCC, DCA, ADCA, MDCA, PGDCA, Tally Prime with GST, and School Computer Tuition. Every program is taught offline with direct practice in our computer lab.
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, idx) => (
            <CourseCard
              key={idx}
              title={course.title}
              badge={course.badge}
              duration={course.duration}
              mode={course.mode}
              price={course.price}
              imageSrc={course.imageSrc}
              detailsHref={course.detailsHref}
              applyHref={course.applyHref}
            />
          ))}
        </div>

        {/* Guidance Box: Which Course Should You Choose? */}
        <div className="cv-auto mt-12 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm max-w-4xl mx-auto">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-normal text-slate-950">
                Which Course Should You Choose?
              </h2>
              <p className="text-slate-950 text-sm sm:text-base leading-relaxed font-normal">
                If you are completely new to computers, start with BCC (3 months). For school students (Class 6th–11th), our School Tuition batch covers typing, MS Office, and academic curriculum. For career accounting, join Tally Prime with GST (3 months). After completing 12th, DCA or ADCA (12 months) is recommended. For college graduates, PGDCA (12 months) provides an advanced professional qualification.
              </p>
              <div className="pt-2 text-xs sm:text-sm text-slate-600 font-normal italic">
                *Note: Fees include Admission, Tuition, and Exam fees. For flexible installment options, please call:{" "}
                <a href="tel:+918103170595" className="text-blue-700 not-italic hover:underline inline-flex items-center gap-1">
                  <PhoneCall className="w-3.5 h-3.5" /> +91 81031 70595
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Drishti Certificate Disclaimer (Note) */}
        <div className="mt-8 text-center text-xs text-slate-500 max-w-2xl mx-auto font-normal italic leading-relaxed">
          <p>
            *Note: Certificate is issued by Drishti Computer Education. Please check with the employer or institution where you plan to use it.
          </p>
        </div>
      </section>
    </main>
  );
}
