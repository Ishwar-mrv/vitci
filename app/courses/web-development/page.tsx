import type { Metadata } from "next";
import CourseDetailsView, { CourseData } from "@/components/CourseDetailsView";
import { WEB_DEVELOPMENT_COURSE_ID } from "@/features/courses/constants";
import { buildBreadcrumbJsonLd, buildCourseJsonLd, buildSocialMetadata, SITE_URL } from "@/lib/seo";

const title = "Web Development Course in Pratappur";
const description =
  "Learn frontend web development with HTML, CSS, JavaScript, and responsive design in a 6-month beginner-friendly course at Vision IT, Pratappur. Total fee ₹9,499.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/courses/web-development",
  },
  ...buildSocialMetadata({
    title,
    description,
    url: `${SITE_URL}/courses/web-development`,
    imageUrl: "/courses/web-development.svg",
    imageAlt: "Web Development Course at Vision IT Pratappur",
  }),
};

const webDevelopmentData: CourseData = {
  courseId: WEB_DEVELOPMENT_COURSE_ID,
  title: "Web Development Course",
  badge: "6 Months • Beginner Friendly",
  duration: "6 Months",
  level: "Beginner",
  mode: "Offline Lab",
  language: "Hindi & English",
  eligibility: "No prior coding experience required",
  about:
    "Build frontend web development skills step by step with HTML, CSS, JavaScript, and responsive design. The course is suitable for beginners starting with their first web pages.",
  fee: {
    total: "₹9,499",
  },
  feeNote:
    "₹9,499 total course fee. Contact the institute to confirm the fee breakdown and payment options.",
  certificateOffered: false,
  careerSupportOffered: false,
  installmentsAvailable: false,
  studyMaterialIncluded: false,
  classroomHighlightTitle: "Offline Classes",
  classroomHighlightDescription: "Classes are held offline at Vision IT.",
  practicalTrainingTitle: "Hands-on Web Practice",
  practicalTrainingDescription: "Practice frontend web development in offline lab classes.",
  skills: [
    "Structure web pages with HTML",
    "Style page layouts with CSS",
    "Add interactive behavior with JavaScript",
    "Create layouts that adapt to different screen sizes",
  ],
  curriculum: [
    {
      title: "Module 1: HTML Foundations",
      desc: "Learn HTML as a foundation for frontend web development.",
      topics: ["HTML"],
    },
    {
      title: "Module 2: CSS and Page Styling",
      desc: "Learn CSS for styling frontend web pages.",
      topics: ["CSS"],
    },
    {
      title: "Module 3: JavaScript Foundations",
      desc: "Learn JavaScript as part of frontend web development.",
      topics: ["JavaScript"],
    },
    {
      title: "Module 4: Responsive Web Design",
      desc: "Learn responsive design for frontend web pages.",
      topics: ["Responsive design"],
    },
  ],
  projects: [],
  careers: [],
};

export default function WebDevelopmentCoursePage() {
  const courseJsonLd = buildCourseJsonLd({
    name: "Web Development Course",
    description:
      "A 6-month beginner-friendly frontend web development course covering HTML, CSS, JavaScript, and responsive design.",
    slug: "web-development",
    durationIso: "P6M",
    price: "9499",
  });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
    { name: "Web Development", path: "/courses/web-development" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <CourseDetailsView course={webDevelopmentData} />
    </>
  );
}
