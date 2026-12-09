import { COURSE_OG_SIZE, renderCourseOgImage } from "@/lib/og-course";

export const runtime = "edge";
export const alt = "Advanced Diploma in Computer Applications (ADCA) at Vision IT Pratappur";
export const size = COURSE_OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderCourseOgImage({
    title: "Advanced Diploma in Computer Applications (ADCA)",
    badge: "Advanced Diploma",
    duration: "12 Months",
    fee: "₹14,999",
  });
}
