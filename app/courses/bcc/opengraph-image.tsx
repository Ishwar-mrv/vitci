import { COURSE_OG_SIZE, renderCourseOgImage } from "@/lib/og-course";

export const runtime = "edge";
export const alt = "Basic Computer Course (BCC) at Vision IT Pratappur";
export const size = COURSE_OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderCourseOgImage({
    title: "Basic Computer Course (BCC)",
    badge: "Beginner Certificate",
    duration: "3 Months",
    fee: "₹2,999",
  });
}
