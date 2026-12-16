import type { Metadata } from "next";
import CourseDetailsView, { CourseData } from "@/components/CourseDetailsView";
import { AGENTIC_AI_COURSE_ID } from "@/features/courses/constants";
import { buildBreadcrumbJsonLd, buildCourseJsonLd, buildSocialMetadata, SITE_URL } from "@/lib/seo";

const title = "Agentic AI Course in Pratappur";
const description =
  "Explore Agentic AI fundamentals, agents and tool use, workflows and automation, evaluation, and safety in this 4-month course at Vision IT. Total fee ₹8,999.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/courses/agentic-ai",
  },
  ...buildSocialMetadata({
    title,
    description,
    url: `${SITE_URL}/courses/agentic-ai`,
    imageUrl: "/courses/agentic-ai.svg",
    imageAlt: "Agentic AI Course at Vision IT Pratappur",
  }),
};

const agenticAiData: CourseData = {
  courseId: AGENTIC_AI_COURSE_ID,
  title: "Agentic AI Course",
  badge: "4 Months • Agentic AI",
  duration: "4 Months",
  level: "Agentic AI Fundamentals",
  mode: "Offline Lab",
  language: "Hindi & English",
  eligibility: "Contact institute to confirm eligibility",
  about:
    "A 4-month course covering Agentic AI fundamentals, agents and tool use, workflows and automation, evaluation, and safety.",
  fee: {
    total: "₹8,999",
  },
  feeNote:
    "₹8,999 total course fee. Contact the institute to confirm the fee breakdown and payment options.",
  certificateOffered: false,
  careerSupportOffered: false,
  installmentsAvailable: false,
  studyMaterialIncluded: false,
  classroomHighlightTitle: "Offline Classes",
  classroomHighlightDescription: "Classes are held offline at Vision IT.",
  practicalTrainingTitle: "Course Focus",
  practicalTrainingDescription:
    "Agentic AI fundamentals, agents and tool use, workflows and automation, evaluation, and safety.",
  skills: [
    "Understand Agentic AI fundamentals",
    "Explore AI agents and tool use",
    "Learn about workflows and automation",
    "Understand evaluation and safety",
  ],
  curriculum: [
    {
      title: "Module 1: Agentic AI Fundamentals",
      desc: "Introduction to the fundamentals of Agentic AI.",
      topics: ["Agentic AI fundamentals"],
    },
    {
      title: "Module 2: Agents and Tool Use",
      desc: "Explore AI agents and how they use tools.",
      topics: ["Agents", "Tool use"],
    },
    {
      title: "Module 3: Workflows and Automation",
      desc: "Learn about workflows and automation in Agentic AI.",
      topics: ["Workflows", "Automation"],
    },
    {
      title: "Module 4: Evaluation and Safety",
      desc: "Explore evaluation and safety considerations for Agentic AI.",
      topics: ["Evaluation", "Safety"],
    },
  ],
  projects: [],
  careers: [],
};

export default function AgenticAiCoursePage() {
  const courseJsonLd = buildCourseJsonLd({
    name: "Agentic AI Course",
    description:
      "A 4-month course covering Agentic AI fundamentals, agents and tool use, workflows and automation, evaluation, and safety.",
    slug: "agentic-ai",
    durationIso: "P4M",
    price: "8999",
  });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
    { name: "Agentic AI", path: "/courses/agentic-ai" },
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
      <CourseDetailsView course={agenticAiData} />
    </>
  );
}
