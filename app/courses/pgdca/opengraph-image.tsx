import { COURSE_OG_SIZE, renderCourseOgImage } from "@/lib/og-course";

export const runtime = "edge";
export const alt = "Post Graduate Diploma in Computer Applications (PGDCA) at Vision IT Pratappur";
export const size = COURSE_OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderCourseOgImage({
    title: "Post Graduate Diploma in Computer Applications (PGDCA)",
    badge: "Post Graduate Diploma",
    duration: "12 Months",
    fee: "₹16,999",
  });
}
