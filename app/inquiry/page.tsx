import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { Metadata } from "next";
import AdmissionFormClientWrapper from "@/features/admissions/components/AdmissionFormClientWrapper";
import { Suspense } from "react";
import BackButton from "@/components/BackButton";
import { buildBreadcrumbJsonLd, buildSocialMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Apply for Course Admission",
  description: "Apply for Agentic AI, Web Development, BCC, DCA, ADCA, MDCA, PGDCA, Tally Prime with GST, and School Computer Tuition at Vision IT Computer Institute, Pratappur.",
  alternates: {
    canonical: "/inquiry",
  },
  ...buildSocialMetadata({
    title: "Apply for Course Admission",
    description: "Apply for Agentic AI, Web Development, BCC, DCA, ADCA, MDCA, PGDCA, Tally Prime with GST, and School Computer Tuition at Vision IT Computer Institute, Pratappur.",
    url: `${SITE_URL}/inquiry`,
  }),
};

export const revalidate = 0;

async function getSupabase() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: () => { },
      },
    }
  );
}

export default async function AdmissionsPage({
  searchParams,
}: {
  searchParams: Promise<{ courseId?: string; type?: string; course?: string }>;
}) {
  const params = await searchParams;
  const courseId = params.courseId || "";
  const type = params.type || "";
  const courseName = params.course || "";
  const supabase = await getSupabase();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: availableCourses } = await supabase
    .from("courses")
    .select("id, title")
    .neq("is_published", false);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Apply Now", path: "/inquiry" },
  ]);

  return (
    <main className="w-full bg-slate-50 min-h-screen py-10 sm:py-16 px-4 flex flex-col justify-center items-center font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Back Button */}
      <div className="w-full max-w-2xl mb-4 px-2">
        <BackButton />
      </div>

      <div className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <Suspense fallback={<FormSkeleton />}>
          <AdmissionFormClientWrapper
            courses={availableCourses || []}
            user={user}
            courseId={courseId}
          />
        </Suspense>
      </div>
    </main>
  );
}

function FormSkeleton() {
  return (
    <div className="p-8 animate-pulse space-y-4">
      <div className="h-10 bg-gray-100 rounded w-1/3 mb-6"></div>
      <div className="h-12 bg-gray-100 rounded"></div>
      <div className="h-12 bg-gray-100 rounded"></div>
      <div className="h-12 bg-gray-100 rounded"></div>
    </div>
  );
}