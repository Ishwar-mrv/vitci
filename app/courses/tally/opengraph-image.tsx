import { COURSE_OG_SIZE, renderCourseOgImage } from "@/lib/og-course";

export const runtime = "edge";
export const alt = "Tally Prime with GST Course at Vision IT Pratappur";
export const size = COURSE_OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderCourseOgImage({
    title: "Tally Prime with GST",
    badge: "Accounting Certificate",
    duration: "3 Months",
    fee: "₹4,499",
  });
}
