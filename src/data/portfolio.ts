export interface ProjectItem {
  id: "buysell" | "proscan" | "mogs-shop" | "lecturescribe";
  name: string;
  tagline: string;
  category: string;
  description: string;
  impact: string;
  liveUrl: string;
  displayUrl: string;
  techStack: string[];
  accent: "blue" | "gold";
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: "blue" | "gold";
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  current: boolean;
  summary: string;
  highlights: string[];
}

export const SITE_CONFIG = {
  name: "Saviour Henry Samuel",
  shortName: "SAVDEV",
  headline: "Full-Stack Developer & AI-Enabled Software Engineer",
  subheadline:
    "Building production web applications with Next.js, TypeScript, and PostgreSQL—accelerated by AI-assisted engineering workflows.",
  location: "Port Harcourt, Nigeria",
  availabilityNote: "Available for Remote International Roles",
  availabilityBadge: "Open to Remote Full-Stack Roles",
  cvUrl:
    "https://drive.google.com/file/d/1kfR3tA8tk1A2k300thuIEOCBb2WB13kc/view?usp=drivesdk",
  email: "savde388@gmail.com",
  phone: "+234 903 762 4245",
  phoneHref: "tel:+2349037624245",
  linkedin: "https://www.linkedin.com/in/saviour-henry-samuel-a468b3430/",
  github: "https://github.com/SAVDEV-TECH",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://2027portfolio.vercel.app"),
} as const;

export const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const PROOF_METRICS = [
  { value: "4+", label: "Shipped Production Apps" },
  { value: "3+ yrs", label: "Full-Stack Delivery" },
  { value: "Next.js", label: "TypeScript & PostgreSQL" },
  { value: "UTC+1", label: "Remote International Ready" },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "buysell",
    name: "BuySell",
    tagline: "B2B & B2C Wholesale Marketplace",
    category: "Marketplace · Full-Stack",
    description:
      "B2B & B2C wholesale marketplace engineered with Next.js, TypeScript, Supabase PostgreSQL, and Vercel to simplify bulk procurement across Africa and international markets.",
    impact: "End-to-end supplier discovery & bulk procurement workflow",
    liveUrl: "https://www.buisell.com.ng/",
    displayUrl: "buisell.com.ng",
    techStack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],
    accent: "blue",
  },
  {
    id: "proscan",
    name: "ProScan",
    tagline: "Automated Retail POS & Barcode Scanner",
    category: "Retail Tech · PWA / APK",
    description:
      "Automated retail point-of-sale and webcam barcode scanner built with Next.js, TypeScript, and PWA technology—packaged as an Android APK for rapid checkout and inventory tracking.",
    impact: "Real-time barcode scanning packaged for desktop & Android",
    liveUrl: "https://proscan-pos.onrender.com/",
    displayUrl: "proscan-pos.onrender.com",
    techStack: ["Next.js", "TypeScript", "PWA", "Android APK", "Render"],
    accent: "gold",
  },
  {
    id: "mogs-shop",
    name: "MOG's Shop",
    tagline: "Online Retail & Wholesale Storefront",
    category: "E-Commerce · Payments",
    description:
      "Live online retail and wholesale storefront crafted with Next.js, Tailwind CSS, and seamless Paystack payment integration for frictionless digital ordering.",
    impact: "Production e-commerce storefront with Paystack checkout",
    liveUrl: "https://mog-six.vercel.app/",
    displayUrl: "mog-six.vercel.app",
    techStack: ["Next.js", "Tailwind CSS", "Paystack", "Vercel"],
    accent: "blue",
  },
  {
    id: "lecturescribe",
    name: "LectureScribe",
    tagline: "AI-Assisted Academic Productivity App",
    category: "AI Product · EdTech",
    description:
      "AI-assisted academic productivity application built with Next.js, TypeScript, and practical AI integration to help students capture, structure, and review lecture content.",
    impact: "Transforms raw lecture material into structured study notes",
    liveUrl: "https://lecturescribe-three.vercel.app/",
    displayUrl: "lecturescribe-three.vercel.app",
    techStack: ["Next.js", "TypeScript", "AI Integration", "Vercel"],
    accent: "gold",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages-frameworks",
    title: "Languages & Frameworks",
    subtitle: "Type-safe frontend and full-stack application foundations",
    accent: "blue",
    skills: [
      "TypeScript",
      "JavaScript (ES6+)",
      "React.js",
      "Next.js (App Router)",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Python",
      "PHP",
      "Java",
    ],
  },
  {
    id: "backend-databases",
    title: "Backend & Databases",
    subtitle: "Relational data modeling, APIs, and production payment rails",
    accent: "gold",
    skills: [
      "PostgreSQL",
      "Supabase",
      "Firebase",
      "Node.js",
      "REST APIs",
      "Paystack",
    ],
  },
  {
    id: "ai-workflows",
    title: "AI & Engineering Workflows",
    subtitle: "High-velocity shipping with reliable verification loops",
    accent: "blue",
    skills: [
      "Cursor AI",
      "Claude Code",
      "Autonomous Build-Test-Fix Loops",
      "Practical AI Integration",
      "Prompt Engineering",
    ],
  },
  {
    id: "tools-deployment",
    title: "Tools & Deployment",
    subtitle: "Shipping fast, resilient, installable, and search-ready software",
    accent: "gold",
    skills: [
      "Git",
      "GitHub",
      "Vercel",
      "Render",
      "PWA",
      "SEO & Performance Optimization",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "uniport-software",
    role: "Assistant Director of Software",
    organization: "Dept. of Information Technology, UNIPORT",
    period: "Apr 2025 – Present",
    current: true,
    summary:
      "Led departmental software projects, organized peer tutoring sessions, and mentored junior developers.",
    highlights: [
      "Directed student-led engineering deliverables and code quality standards",
      "Structured peer tutoring workshops covering TypeScript, React, and Git workflows",
      "Mentored junior developers from fundamentals to live production deployments",
    ],
  },
  {
    id: "freelance-fullstack",
    role: "Freelance Full-Stack Web Developer",
    organization: "Independent · Remote",
    period: "2022 – Present",
    current: true,
    summary:
      "Delivered end-to-end web apps, payment integrations, and cloud deployments for businesses and startups.",
    highlights: [
      "Architected and launched production marketplaces, storefronts, and retail POS systems",
      "Integrated Paystack payments, PostgreSQL/Supabase backends, and PWA capabilities",
      "Managed zero-downtime cloud deployments across Vercel and Render",
    ],
  },
  {
    id: "arcreative",
    role: "Front-End Developer",
    organization: "ARCreative",
    period: "2022 – 2025",
    current: false,
    summary:
      "Built the official ARCreative website and contributed to Creative Hub using React.js and Next.js.",
    highlights: [
      "Engineered responsive, accessible marketing and product interfaces in React.js and Next.js",
      "Collaborated on component architecture and UI polish for the Creative Hub platform",
      "Optimized core web vitals, asset delivery, and cross-device responsiveness",
    ],
  },
];
