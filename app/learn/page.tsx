import { Button } from "@/components/ui/Button";
import { PortalLink } from "@/components/PortalLink";
import { Metadata } from "next";
import Link from "next/link";
import { buildBreadcrumbJsonLd, buildSocialMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Vision Learn — Digital LMS Portal",
  description:
    "Vision Learn is the digital Learning Management System (LMS) for Vision IT Computer Institute students with notes, recorded lectures, quizzes, and progress tracking.",
  alternates: {
    canonical: "/learn",
  },
  ...buildSocialMetadata({
    title: "Vision Learn — Digital LMS Portal",
    description:
      "Vision Learn is the digital Learning Management System (LMS) for Vision IT Computer Institute students with notes, recorded lectures, quizzes, and progress tracking.",
    url: `${SITE_URL}/learn`,
  }),
};

/* ─── Icon Components ─── */
const IconVideo = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
);
const IconChart = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
);
const IconBook = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
);
const IconShield = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
);
const IconChat = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
);
const IconCalendar = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
);
const IconCertificate = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
);
const IconDevice = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
);
const IconCode = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
);
const IconDownload = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
);
const IconBell = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
);
const IconUsers = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
);
const IconArrow = () => (
  <svg className="w-4 h-4 ml-1.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
);
const IconCheck = () => (
  <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
);
const IconX = () => (
  <svg className="w-4 h-4 text-slate-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
);


/* ─── Data ─── */
const features = [
  {
    icon: <IconVideo />,
    title: "On-Demand Video Lectures",
    desc: "Missed a class? No problem. Re-watch recorded sessions, video tutorials, and coding walkthroughs anytime, anywhere. Pause, rewind, and learn at your own pace.",
    color: "blue",
  },
  {
    icon: <IconChart />,
    title: "Real-Time Progress Tracking",
    desc: "Visualize your learning journey with detailed dashboards. Track completed modules, monitor quiz scores, and see how close you are to course completion.",
    color: "indigo",
  },
  {
    icon: <IconBook />,
    title: "Assignments & Study Materials",
    desc: "Download PDF notes, source code files, and practice exercises. Submit project assignments directly through the portal for instructor review and feedback.",
    color: "purple",
  },
  {
    icon: <IconShield />,
    title: "Secure Student Portal",
    desc: "Your data is safe with us. Access your personalized dashboard with secure login credentials. All sessions are encrypted and protected.",
    color: "emerald",
  },
  {
    icon: <IconChat />,
    title: "Doubt Resolution & Chat",
    desc: "Ask questions, participate in discussions, and get your doubts resolved by instructors. Never feel stuck — help is always just a message away.",
    color: "amber",
  },
  {
    icon: <IconCalendar />,
    title: "Batch Schedule & Timetable",
    desc: "View your class schedule, upcoming batch timings, and exam dates all in one place. Stay organized and never miss an important session.",
    color: "rose",
  },
  {
    icon: <IconCertificate />,
    title: "Digital Certificates",
    desc: "Upon course completion, receive digitally verified certificates that you can download, share on LinkedIn, and showcase to employers.",
    color: "cyan",
  },
  {
    icon: <IconDevice />,
    title: "Mobile Responsive Access",
    desc: "Access Vision Learn on any device — desktop, tablet, or mobile phone. The portal is fully optimized for all screen sizes for learning on-the-go.",
    color: "violet",
  },
  {
    icon: <IconCode />,
    title: "Live Coding Playground",
    desc: "Practice coding directly in the browser with our built-in code editor. Run HTML, CSS, JavaScript, and Python code without installing anything.",
    color: "sky",
  },
  {
    icon: <IconDownload />,
    title: "Offline Downloads",
    desc: "Download lecture notes and reference materials for offline study. Perfect for students with limited internet access.",
    color: "teal",
  },
  {
    icon: <IconBell />,
    title: "Smart Notifications",
    desc: "Get instant alerts for new assignments, class updates, results, and announcements. Stay informed about everything happening in your course.",
    color: "orange",
  },
  {
    icon: <IconUsers />,
    title: "Community & Peer Learning",
    desc: "Connect with fellow students, collaborate on projects, and learn together. Build your professional network from day one.",
    color: "pink",
  },
];

const colorMap: Record<string, { bg: string; text: string; hoverBg: string; hoverCard: string; border: string }> = {
  blue: { bg: "bg-slate-100", text: "text-blue-800", hoverBg: "group-hover:bg-blue-700", hoverCard: "hover:bg-slate-50", border: "border-slate-200" },
  indigo: { bg: "bg-slate-100", text: "text-blue-800", hoverBg: "group-hover:bg-blue-700", hoverCard: "hover:bg-slate-50", border: "border-slate-200" },
  purple: { bg: "bg-slate-100", text: "text-blue-800", hoverBg: "group-hover:bg-blue-700", hoverCard: "hover:bg-slate-50", border: "border-slate-200" },
  emerald: { bg: "bg-slate-100", text: "text-blue-800", hoverBg: "group-hover:bg-blue-700", hoverCard: "hover:bg-slate-50", border: "border-slate-200" },
  amber: { bg: "bg-slate-100", text: "text-blue-800", hoverBg: "group-hover:bg-blue-700", hoverCard: "hover:bg-slate-50", border: "border-slate-200" },
  rose: { bg: "bg-slate-100", text: "text-blue-800", hoverBg: "group-hover:bg-blue-700", hoverCard: "hover:bg-slate-50", border: "border-slate-200" },
  cyan: { bg: "bg-slate-100", text: "text-blue-800", hoverBg: "group-hover:bg-blue-700", hoverCard: "hover:bg-slate-50", border: "border-slate-200" },
  violet: { bg: "bg-slate-100", text: "text-blue-800", hoverBg: "group-hover:bg-blue-700", hoverCard: "hover:bg-slate-50", border: "border-slate-200" },
  sky: { bg: "bg-slate-100", text: "text-blue-800", hoverBg: "group-hover:bg-blue-700", hoverCard: "hover:bg-slate-50", border: "border-slate-200" },
  teal: { bg: "bg-slate-100", text: "text-blue-800", hoverBg: "group-hover:bg-blue-700", hoverCard: "hover:bg-slate-50", border: "border-slate-200" },
  orange: { bg: "bg-slate-100", text: "text-blue-800", hoverBg: "group-hover:bg-blue-700", hoverCard: "hover:bg-slate-50", border: "border-slate-200" },
  pink: { bg: "bg-slate-100", text: "text-blue-800", hoverBg: "group-hover:bg-blue-700", hoverCard: "hover:bg-slate-50", border: "border-slate-200" },
};

const journeySteps = [
  { step: "01", title: "Sign Up & Enroll", desc: "Create your free account and enroll in your preferred course through the institute." },
  { step: "02", title: "Get Your Credentials", desc: "Receive unique login credentials to access the Vision Learn student portal." },
  { step: "03", title: "Start Learning", desc: "Watch lectures, download materials, complete assignments, and track your progress." },
  { step: "04", title: "Get Certified", desc: "Complete all modules, pass the final assessment, and download your digital certificate." },
];

const stats = [
  { value: "15+", label: "Active Students" },
  { value: "50+", label: "Video Lectures" },
  { value: "24/7", label: "Portal Access" },
  { value: "100%", label: "Mobile Friendly" },
];

const faqs = [
  {
    q: "How do I access Vision Learn?",
    a: "After enrolling at Vision IT Computer Institute, you'll receive login credentials. Visit learn.visionitinstitute.com and log in with your student email and password.",
  },
  {
    q: "Is Vision Learn free for enrolled students?",
    a: "Yes! Vision Learn is completely free for all students enrolled in any course at Vision IT Computer Institute. It's included with your course fee.",
  },
  {
    q: "Can I access lectures on my mobile phone?",
    a: "Absolutely. Vision Learn is fully responsive and works seamlessly on mobile phones, tablets, and desktop computers.",
  },
  {
    q: "What if I forget my password?",
    a: "You can reset your password using the 'Forgot Password' link on the login page. You'll receive a reset link on your registered email.",
  },
  {
    q: "Can I download lecture notes for offline study?",
    a: "Yes, all PDF notes and study materials can be downloaded for offline access. Video lectures require an internet connection.",
  },
  {
    q: "How long can I access the portal after course completion?",
    a: "You retain access to your course materials for 6 months after course completion, so you can revisit and revise anytime.",
  },
];

const comparisonData = [
  { feature: "24/7 Access to Materials", learn: true, traditional: false },
  { feature: "Recorded Video Lectures", learn: true, traditional: false },
  { feature: "Real-Time Progress Dashboard", learn: true, traditional: false },
  { feature: "Online Assignment Submission", learn: true, traditional: false },
  { feature: "Digital Certificates", learn: true, traditional: false },
  { feature: "Mobile-Friendly Access", learn: true, traditional: false },
  { feature: "Instructor Doubt Resolution", learn: true, traditional: true },
  { feature: "Hands-on Lab Practice", learn: true, traditional: true },
];


export default function LearnPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Vision Learn", path: "/learn" },
  ]);

  return (
    <main className="min-h-screen bg-white pt-20 flex flex-col relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* ════════════════════════════════════════════════════════════
          1. HERO SECTION
      ════════════════════════════════════════════════════════════ */}
      <section className="relative bg-white pt-10 sm:pt-14 pb-16 sm:pb-20 border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-5 px-3 py-1 bg-slate-100 text-slate-700 font-medium rounded-lg text-xs border border-slate-200 cursor-default">
            Vision Learn · Student Portal
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight mb-4 leading-tight text-slate-900">
            Your classroom, wherever you study
          </h1>

          <p className="text-sm md:text-base text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto">
            Use <strong className="text-slate-800">Vision Learn</strong> to access course materials, follow your progress, and stay in touch with instructors.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
            <PortalLink
              className="w-full sm:w-auto px-7 h-12 bg-blue-700 text-white rounded-lg font-medium text-sm transition-colors hover:bg-blue-800 flex items-center justify-center border-none group cursor-pointer"
            >
              Login to Portal
              <IconArrow />
            </PortalLink>
            <Button
              href="#features"
              variant="outline"
              className="w-full sm:w-auto px-7 h-12 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-center font-medium text-sm"
            >
              Explore Features ↓
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8 text-xs text-slate-400 font-medium">
            <span className="flex items-center gap-1.5">
              <IconShield />
              Secure Login
            </span>
            <span className="w-1 h-1 bg-slate-300 rounded-full" />
            <span className="flex items-center gap-1.5">
              <IconDevice />
              All Devices
            </span>
            <span className="w-1 h-1 bg-slate-300 rounded-full" />
            <span className="flex items-center gap-1.5">
              <IconVideo />
              HD Videos
            </span>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════
          2. DASHBOARD MOCKUP SECTION
      ════════════════════════════════════════════════════════════ */}
      <section className="relative -mt-8 sm:-mt-12 z-20 px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-slate-900 rounded-2xl shadow-md border border-slate-700 overflow-hidden flex items-center justify-center aspect-[4/3] sm:aspect-video relative">

            {/* Abstract dashboard representation */}
            <div className="w-full h-full p-4 md:p-6 flex flex-col gap-3 bg-slate-900/95 backdrop-blur-sm">
              {/* Navbar mock */}
              <div className="flex items-center gap-3 mb-2 border-b border-slate-800 pb-3">
                <div className="w-8 h-8 bg-blue-700 rounded-lg" />
                <div className="h-5 w-28 bg-slate-800 rounded-md" />
                <div className="ml-auto flex gap-2 items-center">
                  <div className="h-3 w-3 bg-blue-400 rounded-full" />
                  <div className="h-8 w-8 bg-slate-800 rounded-full" />
                </div>
              </div>

              {/* Content Area mock */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-grow">
                <div className="md:col-span-2 flex flex-col gap-4">
                  {/* Main Video block */}
                  <div className="flex-grow bg-slate-800 rounded-xl border border-slate-700 relative overflow-hidden">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                      <div className="w-4 h-4 bg-white rounded-sm transform translate-x-0.5 [clip-path:polygon(0_0,0_100%,100%_50%)]" />
                    </div>
                    {/* Progress bar mock */}
                    <div className="absolute bottom-0 left-0 w-full h-1.5 bg-slate-700">
                      <div className="h-full bg-blue-500 w-2/5 rounded-r-full" />
                    </div>
                  </div>
                </div>

                {/* Sidebar mock */}
                <div className="hidden md:flex col-span-1 flex-col gap-3">
                  <div className="h-24 bg-slate-800 rounded-xl border border-slate-700 p-3 flex flex-col gap-2">
                    <div className="h-3 w-16 bg-blue-500/40 rounded" />
                    <div className="h-2 w-full bg-slate-700 rounded mt-auto" />
                    <div className="h-2 w-3/4 bg-slate-700 rounded" />
                    <div className="h-2 w-1/2 bg-emerald-500/30 rounded" />
                  </div>
                  <div className="flex-grow bg-slate-800 rounded-xl border border-slate-700 p-3 flex flex-col gap-2">
                    <div className="h-7 w-full bg-slate-700/50 rounded-md flex items-center px-2 gap-2">
                      <div className="w-3 h-3 bg-emerald-400/50 rounded-full" />
                      <div className="h-2 w-16 bg-slate-600 rounded" />
                    </div>
                    <div className="h-7 w-full bg-slate-700/50 rounded-md flex items-center px-2 gap-2">
                      <div className="w-3 h-3 bg-emerald-400/50 rounded-full" />
                      <div className="h-2 w-20 bg-slate-600 rounded" />
                    </div>
                    <div className="h-7 w-full bg-slate-700/50 rounded-md" />
                    <div className="h-7 w-full bg-blue-600/20 border border-blue-500/30 rounded-md mt-1 relative overflow-hidden">
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500" />
                    </div>
                    <div className="h-7 w-full bg-slate-700/50 rounded-md" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="text-center text-xs text-slate-400 mt-3 font-medium">
            ↑ Vision Learn Student Dashboard Preview
          </p>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════
          3. STATS BAR
      ════════════════════════════════════════════════════════════ */}
      <section className="py-8 sm:py-10 bg-white border-y border-slate-200">
        <div className="container mx-auto px-6 lg:px-8 max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl md:text-3xl font-semibold text-slate-900">
                  {s.value}
                </div>
                <div className="text-xs md:text-sm text-slate-500 font-medium mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════
          4. FEATURES SECTION (12 Features Grid)
      ════════════════════════════════════════════════════════════ */}
      <section id="features" className="py-12 sm:py-16 bg-white relative">
        <div className="container mx-auto px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 bg-slate-100 text-slate-700 font-medium rounded-lg text-xs border border-slate-200">
              Platform Features
            </div>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900 mb-3">
              Tools for your course
            </h2>
            <p className="text-xs md:text-sm text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Our custom-built Learning Management System provides all the tools required to master your tech skills — bridging the gap between classroom and home.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => {
              const c = colorMap[f.color];
              return (
                <div
                  key={f.title}
                  className={`bg-white rounded-2xl p-5 sm:p-6 ${c.hoverCard} transition-colors group border ${c.border}`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`w-10 h-10 ${c.bg} ${c.text} rounded-lg flex items-center justify-center ${c.hoverBg} group-hover:text-white transition-colors shrink-0`}
                    >
                      {f.icon}
                    </div>
                    <h3 className="text-sm md:text-base font-semibold text-slate-900">{f.title}</h3>
                  </div>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════
          5. HOW IT WORKS (Student Journey)
      ════════════════════════════════════════════════════════════ */}
      <section className="py-12 sm:py-16 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 bg-blue-50 text-blue-700 font-semibold rounded-full text-xs border border-blue-200/60">
              Student Journey
            </div>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900 mb-3">
              How Vision Learn works
            </h2>
            <p className="text-xs md:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
              Getting started is simple. Follow these four easy steps to begin your learning journey with us.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {journeySteps.map((s, i) => (
              <div key={s.step} className="relative">
                {/* Connector line (hidden on last item & mobile) */}
                {i < journeySteps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[calc(50%+2rem)] w-[calc(100%-2rem)] h-px bg-slate-200 z-0" />
                )}
                <div className="relative bg-white rounded-2xl p-5 border border-slate-200 shadow-sm text-center z-10">
                  <div className="w-12 h-12 mx-auto mb-4 bg-blue-700 text-white rounded-xl flex items-center justify-center font-medium text-sm">
                    {s.step}
                  </div>
                  <h3 className="text-sm md:text-base font-semibold text-slate-900 mb-2">{s.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════
          6. COMPARISON TABLE: Vision Learn vs Traditional
      ════════════════════════════════════════════════════════════ */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-8 max-w-3xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 bg-slate-100 text-slate-700 font-medium rounded-lg text-xs border border-slate-200">
              Why Vision Learn?
            </div>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900 mb-3">
              Vision Learn vs <span className="text-slate-400">Traditional Learning</span>
            </h2>
            <p className="text-xs md:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
              See how our digital learning platform gives you an edge over traditional classroom-only education.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            {/* Table Header */}
            <div className="grid grid-cols-[minmax(0,1fr)_72px_72px] sm:grid-cols-3 bg-slate-100 border-b border-slate-200">
              <div className="px-3 sm:px-5 py-4 text-[11px] sm:text-xs font-medium text-slate-600">Feature</div>
              <div className="px-2 sm:px-5 py-4 text-[11px] sm:text-xs font-medium text-blue-800 text-center break-words">Vision Learn</div>
              <div className="px-2 sm:px-5 py-4 text-[11px] sm:text-xs font-medium text-slate-600 text-center break-words">Traditional</div>
            </div>
            {/* Table Rows */}
            {comparisonData.map((row, i) => (
              <div
                key={row.feature}
                className={`grid grid-cols-[minmax(0,1fr)_72px_72px] sm:grid-cols-3 items-center ${i < comparisonData.length - 1 ? "border-b border-slate-100" : ""}`}
              >
                <div className="px-3 sm:px-5 py-3.5 text-xs md:text-sm text-slate-700">{row.feature}</div>
                <div className="px-2 sm:px-5 py-3.5 flex justify-center">
                  {row.learn ? <IconCheck /> : <IconX />}
                </div>
                <div className="px-2 sm:px-5 py-3.5 flex justify-center">
                  {row.traditional ? <IconCheck /> : <IconX />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════
          7. FEATURE DEEP-DIVE SECTION
      ════════════════════════════════════════════════════════════ */}
      <section className="py-12 sm:py-16 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 bg-slate-100 text-slate-700 font-medium rounded-lg text-xs border border-slate-200">
              Deep Dive
            </div>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900 mb-3">
              Course tools in practice
            </h2>
          </div>

          {/* Feature 1: Video Lectures */}
          <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
            <div>
              <div className="inline-flex items-center gap-2 mb-3 px-2 py-0.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-semibold">
                <IconVideo /> Video Learning
              </div>
              <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-3">HD Video Lectures with Playback Control</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                Every class conducted at Vision IT is recorded in HD quality and uploaded to your portal within hours. You can pause, rewind, adjust playback speed, and rewatch as many times as needed.
              </p>
              <ul className="space-y-2">
                {["HD quality recordings", "Variable playback speed (0.5x - 2x)", "Chapter markers for easy navigation", "Watch on any device"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-slate-600">
                    <IconCheck /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-900 rounded-2xl p-4 sm:p-6 aspect-video relative overflow-hidden border border-slate-700">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                <div className="w-5 h-5 bg-white rounded-sm transform translate-x-0.5 [clip-path:polygon(0_0,0_100%,100%_50%)]" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                <div className="flex-grow h-1 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full w-1/3 bg-blue-500 rounded-full" />
                </div>
                <span className="text-[10px] text-slate-400 font-mono">12:34 / 45:20</span>
              </div>
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <div className="h-2 w-2 bg-blue-400 rounded-full" />
                <span className="text-[10px] text-slate-400 font-medium">Recorded lecture</span>
              </div>
            </div>
          </div>

          {/* Feature 2: Progress Tracking */}
          <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
            <div className="order-2 md:order-1 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              {/* Mock progress dashboard */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-slate-700">Your Progress</span>
                <span className="text-xs font-medium text-blue-800 bg-blue-50 px-2 py-1 rounded-lg">72% complete</span>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden mb-4">
                <div className="h-full w-[72%] bg-blue-700 rounded-full" />
              </div>
              <div className="space-y-3">
                {[
                  { name: "HTML & CSS Basics", pct: 100, done: true },
                  { name: "JavaScript Fundamentals", pct: 85, done: false },
                  { name: "React.js", pct: 45, done: false },
                  { name: "Node.js & APIs", pct: 0, done: false },
                ].map((mod) => (
                  <div key={mod.name} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${mod.done ? "bg-emerald-500 border-emerald-500" : "border-slate-200"}`}>
                      {mod.done && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-slate-700">{mod.name}</span>
                        <span className="text-[10px] text-slate-400">{mod.pct}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${mod.pct === 100 ? "bg-emerald-500" : mod.pct > 0 ? "bg-blue-500" : "bg-slate-200"}`}
                          style={{ width: `${mod.pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 md:order-2">
              <div className="inline-flex items-center gap-2 mb-3 px-2 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium">
                <IconChart /> Analytics
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-3">Detailed Progress Analytics</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                Your personal dashboard shows exactly where you stand. Track module completion, quiz scores, attendance, and assignment submissions — all in real-time.
              </p>
              <ul className="space-y-2">
                {["Module-wise completion tracking", "Quiz & test score history", "Attendance records", "Performance comparison"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-slate-600">
                    <IconCheck /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Feature 3: Assignments */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-3 px-2 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium">
                <IconBook /> Study Hub
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-3">Assignment Submission & Resources</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                All your study materials in one place. Download lecture notes as PDFs, access source code repositories, and submit completed assignments directly for instructor review.
              </p>
              <ul className="space-y-2">
                {["One-click PDF downloads", "Source code access (GitHub integrated)", "Online assignment submission", "Instructor feedback & grades"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-slate-600">
                    <IconCheck /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm">
              {/* Mock assignments panel */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-xs font-semibold text-slate-700">Recent Assignments</span>
                <span className="text-[10px] text-blue-600 font-semibold cursor-pointer hover:underline">View All →</span>
              </div>
              <div className="space-y-3">
                {[
                  { name: "Build a Portfolio Website", status: "Submitted" },
                  { name: "JavaScript Quiz #3", status: "Graded: 92%" },
                  { name: "React Todo App", status: "Due: Jun 10" },
                  { name: "SQL Database Design", status: "Not Started" },
                ].map((a) => (
                  <div key={a.name} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors">
                    <div className="w-2 h-8 rounded-full bg-blue-700 shrink-0" />
                    <div className="flex-grow min-w-0">
                      <div className="text-xs font-semibold text-slate-700 truncate">{a.name}</div>
                      <div className="text-[10px] text-slate-600">{a.status}</div>
                    </div>
                    <IconDownload />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════
          8. FAQ SECTION
      ════════════════════════════════════════════════════════════ */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-8 max-w-3xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 bg-slate-100 text-slate-700 font-medium rounded-lg text-xs border border-slate-200">
              Got Questions?
            </div>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900 mb-3">
              Frequently asked questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden hover:border-slate-200 transition-colors">
                <summary className="flex items-center justify-between cursor-pointer px-6 py-4 text-sm font-semibold text-slate-800 select-none list-none">
                  <span>{faq.q}</span>
                  <svg
                    className="w-5 h-5 text-slate-400 transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-6 pb-4 text-xs md:text-sm text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════
          9. BOTTOM CTA SECTION
      ════════════════════════════════════════════════════════════ */}
      <section className="py-12 sm:py-16 bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-2xl">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-white/10 text-slate-200 font-medium rounded-lg text-xs border border-white/10">
            <span className="inline-flex rounded-full h-2 w-2 bg-blue-400" />
            Portal is Live
          </div>

          <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-4">
            Continue learning with Vision Learn
          </h2>
          <p className="text-blue-100/70 text-sm md:text-base max-w-xl mx-auto mb-8 font-medium leading-relaxed">
            Log in to the Vision Learn portal with your student credentials and pick up right where you left off. Your next skill is just one click away.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
            <PortalLink
              className="px-7 h-12 rounded-lg bg-white text-slate-900 hover:bg-slate-100 transition-colors font-medium text-sm inline-flex items-center justify-center gap-2 group w-full sm:w-auto cursor-pointer"
            >
              Go to Portal
              <IconArrow />
            </PortalLink>
            <Link
              href="/courses"
              className="px-7 h-12 rounded-lg bg-transparent border border-white/30 text-white hover:bg-white/10 transition-colors font-medium text-sm inline-flex items-center justify-center w-full sm:w-auto"
            >
              Explore Courses
            </Link>
          </div>

          {/* Support note */}
          <p className="text-xs text-slate-400 mt-6">
            Need help? Contact us at{" "}
            <Link href="/contact" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">
              Vision IT Support
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
