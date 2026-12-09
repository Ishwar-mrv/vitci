import { COURSE_OG_SIZE, renderCourseOgImage } from "@/lib/og-course";

export const runtime = "edge";
export const alt = "Master Diploma in Computer Applications (MDCA) at Vision IT Pratappur";
export const size = COURSE_OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderCourseOgImage({
    title: "Master Diploma in Computer Applications (MDCA)",
    badge: "Master Diploma",
    duration: "18 Months",
    fee: "₹15,999",
  });
}
