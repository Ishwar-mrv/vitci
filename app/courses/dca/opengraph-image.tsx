import { COURSE_OG_SIZE, renderCourseOgImage } from "@/lib/og-course";

export const runtime = "edge";
export const alt = "Diploma in Computer Applications (DCA) at Vision IT Pratappur";
export const size = COURSE_OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderCourseOgImage({
    title: "Diploma in Computer Applications (DCA)",
    badge: "12-Month Diploma",
    duration: "12 Months",
    fee: "₹13,999",
  });
}
