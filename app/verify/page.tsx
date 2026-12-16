import { Metadata } from "next";
import VerificationPortal from "@/features/verification/components/VerificationPortal";
import { buildBreadcrumbJsonLd, buildSocialMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Student Certificate Verification",
  description:
    "Verify student certificate records using Certificate ID and Date of Birth. Certificates are issued by Drishti Computer Education for Vision IT branch students.",
  alternates: {
    canonical: "/verify",
  },
  ...buildSocialMetadata({
    title: "Student Certificate Verification",
    description:
      "Verify student certificate records using Certificate ID and Date of Birth for Vision IT branch students.",
    url: `${SITE_URL}/verify`,
  }),
};

export const revalidate = 0;

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const params = await searchParams;
  const initialQuery = params.id || "";

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Verify Certificate", path: "/verify" },
  ]);

  return (
    <main className="w-full bg-slate-50 min-h-screen pt-16 sm:pt-20 pb-12 px-4 sm:px-6 lg:px-8 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-10 pt-4 sm:pt-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-normal text-slate-950 mb-3 tracking-tight">
            Verify Student Record
          </h1>
          <p className="text-slate-950 text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed font-normal">
            Enter both Certificate ID and Date of Birth to verify student records. Certificates are issued by Drishti Computer Education. This portal displays verification records for Vision IT branch students.
          </p>
        </div>

        {/* Verification Portal Wrapper */}
        <div className="mt-6">
          <VerificationPortal initialQuery={initialQuery} />
        </div>
      </div>
    </main>
  );
}
