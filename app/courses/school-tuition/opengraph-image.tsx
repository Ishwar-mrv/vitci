import { COURSE_OG_SIZE, renderCourseOgImage } from "@/lib/og-course";

export const runtime = "edge";
export const alt = "School Computer Tuition (Class 6th - 11th) at Vision IT Pratappur";
export const size = COURSE_OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderCourseOgImage({
    title: "School Computer Tuition (Class 6th – 11th)",
    badge: "School Batch",
    duration: "Monthly Batches",
    fee: "₹599 / month",
  });
}
