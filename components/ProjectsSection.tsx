"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Eye,
  Github,
  Layers,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import FadeIn from "./FadeIn";
import { GlassLayersAsset, GlassRocketAsset } from "./GlassyAssets";

type ProjectCategory = "All" | "Full-Stack" | "Client Work" | "Production";

type CaseStudyProject = {
  id: string;
  number: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  role: string;
  period: string;
  impact: string;
  tagline: string;
  problem: string;
  solution: string;
  outcome: string;
  tech: string[];
  architecture: {
    summary: string;
    flow: string[];
    highlights: string[];
    snippetTitle: string;
    snippet: string;
  };
  liveUrl?: string;
  githubUrl?: string;
  images: string[];
};

const PROJECTS: CaseStudyProject[] = [
  {
    id: "mahasya",
    number: "01",
    title: "Mahasya Platform",
    category: "Production",
    role: "Associate Software Engineer (Full-Stack)",
    period: "Oct 2025 – Present",
    impact: "Production wellness & e-commerce platform",
    tagline:
      "End-to-end digital wellness platform with assessments, treatment plans, subscriptions, Razorpay checkout, and doctor bookings.",
    problem:
      "Patients needed a unified experience to complete health assessments, receive tailored plans, book doctor consultations, and manage recurring subscriptions without friction.",
    solution:
      "Built responsive Next.js frontends and REST APIs backed by PostgreSQL, Prisma, Supabase, and Directus CMS — with integrated Razorpay payment workflows, authentication, and notifications.",
    outcome:
      "Actively running in production across staging and live deployments with optimized query performance and reliable payment verification.",
    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Supabase",
      "Razorpay",
      "Directus CMS",
    ],
    architecture: {
      summary:
        "Modular Next.js App Router frontend with typed API layer, Prisma ORM over Supabase PostgreSQL, and Directus headless CMS.",
      flow: [
        "Next.js UI + React Query",
        "REST API Layer & Auth",
        "Prisma ORM / Transactions",
        "PostgreSQL (Supabase)",
        "Razorpay Webhooks",
      ],
      highlights: [
        "Integrated Razorpay payment creation, signature verification, and subscription lifecycle",
        "Managed dynamic treatment content and notifications via Directus CMS",
        "Handled debugging, caching optimization, and staging → production releases",
      ],
      snippetTitle: "razorpay-verify.ts",
      snippet: `const expected = crypto
  .createHmac("sha256", process.env.RAZORPAY_SECRET!)
  .update(\`\${orderId}|\${paymentId}\`)
  .digest("hex")

if (expected !== signature) {
  throw new Error("Invalid payment signature")
}`,
    },
    images: [
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
    ],
  },
  {
    id: "real-estate-crm",
    number: "02",
    title: "Real Estate CRM",
    category: "Full-Stack",
    role: "Full-Stack Developer",
    period: "2025",
    impact: "Zero duplicate bookings via DB transactions",
    tagline:
      "Lead management with a 7-stage sales pipeline, property inventory, booking dashboards, and role-based access.",
    problem:
      "Sales teams struggled with spreadsheet tracking, missed follow-ups, and accidental double-booking of the same property unit by concurrent agents.",
    solution:
      "Engineered a structured CRM with a 7-stage lead pipeline, live inventory status, role-based access control, and atomic PostgreSQL transactions on unit bookings.",
    outcome:
      "Eliminated duplicate booking race conditions and gave teams instant visibility across leads, follow-ups, and conversions.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
    ],
    architecture: {
      summary:
        "Atomic transaction-backed booking engine on PostgreSQL + Supabase with strict role-based dashboards.",
      flow: [
        "Agent / Admin UI",
        "RBAC Guard Middleware",
        "Atomic SQL Transaction",
        "Inventory Lock & Audit",
        "Live Dashboard Metrics",
      ],
      highlights: [
        "7-stage lead conversion pipeline with automated follow-up tracking",
        "Row-level transactional booking guard prevents concurrent double-bookings",
        "Role-scoped dashboards tailored for sales agents and managers",
      ],
      snippetTitle: "book-unit.sql",
      snippet: `BEGIN;
UPDATE properties
SET status = 'BOOKED', booked_by = $1
WHERE id = $2 AND status = 'AVAILABLE'
RETURNING *;
INSERT INTO bookings (unit_id, lead_id)
VALUES ($2, $3);
COMMIT;`,
    },
    liveUrl: "https://github.com/Arumuga-Raja-p",
    githubUrl: "https://github.com/Arumuga-Raja-p",
    images: [
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
    ],
  },
  {
    id: "vinspire",
    number: "03",
    title: "Vinspire Studio",
    category: "Client Work",
    role: "Frontend & CMS Developer",
    period: "2025",
    impact: "Live client site · Sanity CMS powered",
    tagline:
      "Responsive interior design website in Singapore with dynamic Sanity CMS content editing and refined UI craft.",
    problem:
      "The interior design business needed a modern showcase site where their non-technical team could effortlessly publish new projects and portfolio galleries.",
    solution:
      "Built a sleek Next.js + TypeScript frontend combining Shadcn UI, Material UI, and React Bits motion components, wired directly to Sanity CMS schemas.",
    outcome:
      "Launched live at vinspire.com.sg with blazing load times, responsive mobile galleries, and zero-code content updates for the client.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Sanity CMS",
      "Shadcn UI",
      "Material UI",
    ],
    architecture: {
      summary:
        "CMS-driven static/ISR architecture pulling typed content from Sanity GROQ queries into reusable React sections.",
      flow: [
        "Sanity Studio",
        "GROQ Content API",
        "Next.js ISR Pages",
        "Responsive UI Blocks",
      ],
      highlights: [
        "Schema-first CMS modeling for portfolios, testimonials, and service blocks",
        "Blended Shadcn UI + Material UI with custom Tailwind design tokens",
        "Fully responsive layouts tuned across mobile, tablet, and widescreen",
      ],
      snippetTitle: "sanity-query.ts",
      snippet: `export const projectsQuery = groq\`
  *[_type == "project"] | order(_createdAt desc) {
    _id, title, slug, category,
    "coverUrl": mainImage.asset->url
  }
\``,
    },
    liveUrl: "https://www.vinspire.com.sg",
    images: [
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
    ],
  },
  {
    id: "green-homes",
    number: "04",
    title: "Green Homes Property",
    category: "Client Work",
    role: "Frontend & CMS Developer",
    period: "2025",
    impact: "Live client site · Dynamic CMS listings",
    tagline:
      "Modern real estate web platform with responsive property sections and seamless Sanity CMS content management.",
    problem:
      "Green Homes needed a polished digital presence capable of displaying property showcases cleanly on phones while staying easy to update as listings changed.",
    solution:
      "Delivered reusable Next.js + Tailwind CSS UI sections with Sanity CMS integration, crisp typography, and interactive component states.",
    outcome:
      "Shipped live at greenhomesproperty.com, providing fast browsing for property buyers and easy self-service publishing for the business.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Sanity CMS",
      "Shadcn UI",
      "Material UI",
    ],
    architecture: {
      summary:
        "Reusable component library rendered dynamically from Sanity CMS documents for rapid listing updates.",
      flow: [
        "Sanity CMS",
        "Typed Data Layer",
        "Reusable Section System",
        "Live Production Site",
      ],
      highlights: [
        "Modular card and hero sections driven by live CMS fields",
        "Optimized images and responsive grid breakpoints for mobile buyers",
        "Clean TypeScript interfaces ensuring zero runtime schema surprises",
      ],
      snippetTitle: "listing-card.tsx",
      snippet: `interface Listing {
  id: string
  title: string
  location: string
  price: string
  image: string
}`,
    },
    liveUrl: "https://www.greenhomesproperty.com",
    images: [
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
    ],
  },
  {
    id: "student-management",
    number: "05",
    title: "Student Management System",
    category: "Full-Stack",
    role: "Full-Stack Developer",
    period: "2024",
    impact: "RESTful CRUD API + PostgreSQL integration",
    tagline:
      "Full-stack Student Management System built with HTML5, CSS3, JavaScript, Node.js (Express), and PostgreSQL for structured student records and marks.",
    problem:
      "Managing student profiles and academic marks manually was slow, unstructured, and prone to human error across devices.",
    solution:
      "Used semantic HTML and responsive CSS for a mobile-friendly UI, JavaScript DOM methods and fetch() for live API calls, and Node.js/Express REST APIs backed by PostgreSQL SQL queries.",
    outcome:
      "Delivered complete frontend-backend integration with real-database CRUD operations for student data and marks.",
    tech: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
    ],
    architecture: {
      summary:
        "Clean 3-tier full-stack architecture connecting semantic responsive UI via fetch() to Node.js/Express REST APIs and PostgreSQL.",
      flow: [
        "Semantic HTML5 / CSS3 UI",
        "JS DOM + fetch()",
        "Node.js / Express REST API",
        "PostgreSQL SQL Queries",
      ],
      highlights: [
        "Semantic HTML5 and responsive CSS3 layout for structured, mobile-friendly usability",
        "Dynamic frontend interactivity powered by DOM methods and fetch() API calls",
        "Node.js & Express REST APIs handling student records and marks CRUD with PostgreSQL",
      ],
      snippetTitle: "students.route.js",
      snippet: `router.post("/students", async (req, res) => {
  const { name, dept, marks } = req.body
  const result = await pool.query(
    "INSERT INTO students (name, dept, marks) VALUES ($1,$2,$3) RETURNING *",
    [name, dept, marks]
  )
  res.status(201).json(result.rows[0])
})`,
    },
    githubUrl: "https://github.com/Arumuga-Raja-p",
    images: [
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
    ],
  },
];

const FILTERS: ProjectCategory[] = [
  "All",
  "Production",
  "Full-Stack",
  "Client Work",
];

type ProjectsSectionProps = {
  onOpenContact?: () => void;
};

export default function ProjectsSection({
  onOpenContact,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");
  const [hoveredProject, setHoveredProject] = useState<CaseStudyProject | null>(
    null,
  );
  const [selectedProject, setSelectedProject] =
    useState<CaseStudyProject | null>(null);
  const [drawerTab, setDrawerTab] = useState<"client" | "arch">("client");
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  // Smooth spring cursor tracker for desktop floating preview
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.4 });

  const filtered =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
      window.__lenis?.stop();
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [selectedProject]);

  useEffect(() => {
    const clearHover = () => setHoveredProject(null);
    window.addEventListener("scroll", clearHover, { passive: true });
    window.addEventListener("wheel", clearHover, { passive: true });
    window.addEventListener("blur", clearHover);
    return () => {
      window.removeEventListener("scroll", clearHover);
      window.removeEventListener("wheel", clearHover);
      window.removeEventListener("blur", clearHover);
    };
  }, []);

  const openProject = (proj: CaseStudyProject) => {
    setSelectedProject(proj);
    setDrawerTab("client");
    setActiveImgIdx(0);
    setHoveredProject(null);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    mouseX.set(e.clientX + 28);
    mouseY.set(e.clientY - 110);
  };

  return (
    <section
      id="projects"
      className="relative z-10 bg-transparent text-[#D7E2EA] px-5 sm:px-8 md:px-12 py-24 sm:py-28 md:py-32 overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredProject(null)}
    >
      {/* Floating Glassy 3D Assets (unique to Projects) */}
      <GlassRocketAsset
        className="hidden md:block absolute top-14 left-[2%] lg:left-[4%] w-[130px] lg:w-[170px] z-0 opacity-90"
        floatDelay={0.3}
      />
      <GlassLayersAsset
        className="hidden md:block absolute bottom-14 right-[3%] lg:right-[5%] w-[120px] lg:w-[155px] z-0 opacity-90"
        floatDelay={1.0}
      />
      <div className="w-full px-1 sm:px-2 lg:px-6 xl:px-10">
        {/* Creative right-aligned dual-font header */}
        <FadeIn
          y={40}
          className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="hidden sm:block flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#D7E2EA]/25 to-[#D7E2EA]/60 mb-4 mr-6" />
          <div className="text-left sm:text-right">
            <p className="text-[11px] uppercase tracking-[0.4em] text-[#BBCCD7]/60 mb-2 font-light">
              03 &nbsp;/&nbsp; Selected Work
            </p>
            <h2
              className="leading-[0.95] tracking-tight"
              style={{ fontSize: "clamp(2.8rem, 9vw, 112px)" }}
            >
              <span className="font-semibold text-[#D7E2EA] mr-3 sm:mr-4">
                Selected
              </span>
              <span className="font-stylish hero-heading pr-2">Projects</span>
            </h2>
          </div>
        </FadeIn>

        {/* Interactive Filter Tabs + Hint */}
        <FadeIn
          y={20}
          delay={0.08}
          className="mb-8 sm:mb-10 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-md">
            {FILTERS.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`relative rounded-full px-4 py-1.5 text-xs uppercase tracking-wider transition-colors ${
                    active
                      ? "text-[#0C0C0C] font-medium"
                      : "text-[#D7E2EA]/70 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="proj-filter"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-[#D7E2EA]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <p className="text-[11px] uppercase tracking-[0.22em] text-[#BBCCD7]/55">
            Click any project for Case Study &amp; Architecture
          </p>
        </FadeIn>

        {/* Interactive Project Rows */}
        <div
          className="border-t border-white/15"
          onMouseLeave={() => setHoveredProject(null)}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((proj) => (
              <motion.article
                key={proj.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                onMouseEnter={() => setHoveredProject(proj)}
                onClick={() => openProject(proj)}
                className="group relative border-b border-white/15 py-6 sm:py-8 md:py-9 cursor-pointer transition-colors hover:bg-white/[0.025] px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-2xl"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8">
                  {/* Left: Number + Title + Impact */}
                  <div className="flex items-start sm:items-center gap-4 sm:gap-7 min-w-0">
                    <span className="font-mono text-xs sm:text-sm text-[#BBCCD7]/50 pt-1.5 sm:pt-0 shrink-0">
                      {proj.number}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5 mb-1">
                        <h3
                          className="font-semibold tracking-tight text-[#D7E2EA] transition-all duration-300 group-hover:translate-x-1"
                          style={{ fontSize: "clamp(1.45rem, 3.2vw, 2.6rem)" }}
                        >
                          {proj.title}
                        </h3>
                        <span className="rounded-full border border-[#D7E2EA]/20 bg-white/[0.04] px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-[#BBCCD7]">
                          {proj.category}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/65 max-w-xl leading-relaxed">
                        {proj.impact}
                      </p>
                    </div>
                  </div>

                  {/* Right: Tech Chips + CTA Arrow */}
                  <div className="flex items-center justify-between lg:justify-end gap-4 pl-8 sm:pl-12 lg:pl-0 shrink-0">
                    <div className="hidden sm:flex flex-wrap gap-1.5 justify-end max-w-[280px]">
                      {proj.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#D7E2EA]/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/25 bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-widest text-[#D7E2EA] transition-all duration-300 group-hover:bg-[#D7E2EA] group-hover:text-[#0C0C0C]">
                      <span>Inspect</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </div>

                {/* Mobile inline thumbnail preview (hidden on lg where floating cursor preview appears) */}
                <div className="lg:hidden mt-4 pl-8 sm:pl-12">
                  <div className="w-full max-w-[360px] h-[160px] sm:h-[180px] overflow-hidden rounded-2xl border border-white/10 bg-[#141518]">
                    <img
                      src={proj.images[0]}
                      alt={`${proj.title} preview`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Desktop Cursor-Following Floating Preview Card */}
      <AnimatePresence>
        {hoveredProject && !selectedProject && (
          <motion.div
            key="hover-preview"
            initial={{ opacity: 0, scale: 0.86, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            exit={{ opacity: 0, scale: 0.88, rotate: -4 }}
            transition={{ duration: 0.22 }}
            style={{
              x: springX,
              y: springY,
            }}
            className="pointer-events-none fixed top-0 left-0 z-40 hidden lg:block w-[320px] rounded-2xl border border-[#BBCCD7]/35 bg-[#101114]/95 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-md"
          >
            <div className="w-full h-[185px] overflow-hidden rounded-xl bg-[#16171a]">
              <img
                src={hoveredProject.images[0]}
                alt={hoveredProject.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between px-2 pt-2.5 pb-1 text-[10px] uppercase tracking-widest text-[#BBCCD7]">
              <span>{hoveredProject.title}</span>
              <span className="inline-flex items-center gap-1 text-[#D7E2EA]">
                <Eye className="w-3 h-3" /> Open
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Over Case Study Drawer — Portaled to document.body so no section can cover it */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                data-lenis-prevent
                className="fixed inset-0 z-[90] flex justify-end bg-black/75 backdrop-blur-md"
              >
                <motion.aside
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", stiffness: 280, damping: 32 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative h-full w-full max-w-2xl overflow-y-auto border-l border-white/15 bg-[#0C0C0C] text-[#D7E2EA] p-6 sm:p-9 shadow-2xl"
                  data-lenis-prevent
                >
                  {/* Top Close Row */}
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                    <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.25em] text-[#BBCCD7]/70">
                      <span>{selectedProject.number}</span>
                      <span>/</span>
                      <span>{selectedProject.category}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      aria-label="Close case study"
                      className="rounded-full border border-white/20 p-2 text-[#D7E2EA]/80 hover:bg-white/10 hover:text-white transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Title & TL;DR Strip */}
                  <div className="mt-6">
                    <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#D7E2EA]">
                      {selectedProject.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base font-light text-[#BBCCD7]/85 leading-relaxed">
                      {selectedProject.tagline}
                    </p>

                    <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/[0.025] p-4 text-xs">
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-[#BBCCD7]/55 mb-1">
                          Role
                        </p>
                        <p className="text-[#D7E2EA] font-medium leading-snug">
                          {selectedProject.role}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-[#BBCCD7]/55 mb-1">
                          Timeline
                        </p>
                        <p className="text-[#D7E2EA] font-medium">
                          {selectedProject.period}
                        </p>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <p className="text-[10px] uppercase tracking-widest text-[#BBCCD7]/55 mb-1">
                          Impact
                        </p>
                        <p className="text-[#D7E2EA] font-medium leading-snug">
                          {selectedProject.impact}
                        </p>
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="mt-5 flex flex-wrap gap-3">
                      {selectedProject.liveUrl && (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#D7E2EA] px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#0C0C0C] hover:bg-white transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Live Project
                        </a>
                      )}
                      {selectedProject.githubUrl && (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/35 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-white/10 transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          Source Code
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Dual-Mode Toggle: Client View vs Architecture View */}
                  <div className="mt-8 flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] p-1 w-fit">
                    {[
                      {
                        id: "client" as const,
                        label: "Client View",
                        icon: Eye,
                      },
                      {
                        id: "arch" as const,
                        label: "Architecture",
                        icon: Code2,
                      },
                    ].map((tab) => {
                      const Icon = tab.icon;
                      const isActive = drawerTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setDrawerTab(tab.id)}
                          className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs uppercase tracking-wider transition-colors ${
                            isActive
                              ? "text-[#0C0C0C] font-medium"
                              : "text-[#D7E2EA]/75 hover:text-white"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="drawer-tab"
                              transition={{
                                type: "spring",
                                stiffness: 360,
                                damping: 30,
                              }}
                              className="absolute inset-0 rounded-full bg-[#D7E2EA]"
                            />
                          )}
                          <Icon className="relative z-10 w-3.5 h-3.5" />
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Tab Content */}
                  <div className="mt-6">
                    {drawerTab === "client" ? (
                      <div className="flex flex-col gap-6">
                        {/* Interactive Image Gallery */}
                        <div>
                          <div className="w-full h-[220px] sm:h-[280px] overflow-hidden rounded-2xl border border-white/15 bg-[#151619]">
                            <img
                              src={selectedProject.images[activeImgIdx]}
                              alt={`${selectedProject.title} screenshot ${activeImgIdx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="mt-3 grid grid-cols-3 gap-2.5">
                            {selectedProject.images.map((img, i) => (
                              <button
                                key={img}
                                type="button"
                                onClick={() => setActiveImgIdx(i)}
                                className={`h-16 overflow-hidden rounded-xl border transition-all ${
                                  activeImgIdx === i
                                    ? "border-[#D7E2EA] opacity-100"
                                    : "border-white/10 opacity-55 hover:opacity-90"
                                }`}
                              >
                                <img
                                  src={img}
                                  alt=""
                                  className="w-full h-full object-cover"
                                />
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Problem / Solution / Outcome */}
                        <div className="grid grid-cols-1 gap-4">
                          {[
                            { label: "Problem", text: selectedProject.problem },
                            {
                              label: "Solution",
                              text: selectedProject.solution,
                            },
                            { label: "Outcome", text: selectedProject.outcome },
                          ].map((block) => (
                            <div
                              key={block.label}
                              className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5"
                            >
                              <p className="text-[10px] uppercase tracking-[0.25em] text-[#BBCCD7]/70 mb-1.5">
                                {block.label}
                              </p>
                              <p className="text-sm font-light text-[#D7E2EA]/85 leading-relaxed">
                                {block.text}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-5">
                        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                          <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-[#BBCCD7]/75 mb-2">
                            <Layers className="w-3.5 h-3.5" />
                            System Overview
                          </p>
                          <p className="text-sm font-light text-[#D7E2EA]/85 leading-relaxed">
                            {selectedProject.architecture.summary}
                          </p>

                          {/* Data Flow Pills */}
                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            {selectedProject.architecture.flow.map(
                              (node, i) => (
                                <React.Fragment key={node}>
                                  <span className="rounded-lg border border-[#BBCCD7]/30 bg-white/[0.05] px-3 py-1.5 text-xs text-[#D7E2EA]">
                                    {node}
                                  </span>
                                  {i <
                                    selectedProject.architecture.flow.length -
                                      1 && (
                                    <span className="text-[#BBCCD7]/50 text-xs">
                                      →
                                    </span>
                                  )}
                                </React.Fragment>
                              ),
                            )}
                          </div>
                        </div>

                        {/* Engineering Highlights */}
                        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                          <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-[#BBCCD7]/75 mb-3">
                            <Sparkles className="w-3.5 h-3.5" />
                            Engineering Highlights
                          </p>
                          <ul className="flex flex-col gap-2 list-none">
                            {selectedProject.architecture.highlights.map(
                              (h) => (
                                <li
                                  key={h}
                                  className="flex items-start gap-2 text-sm font-light text-[#D7E2EA]/85"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#BBCCD7] shrink-0" />
                                  <span>{h}</span>
                                </li>
                              ),
                            )}
                          </ul>
                        </div>

                        {/* Code Snippet Preview */}
                        <div className="rounded-2xl border border-white/15 bg-[#090A0C] overflow-hidden">
                          <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 text-[11px] font-mono text-[#BBCCD7]/75">
                            <span className="inline-flex items-center gap-1.5">
                              <Terminal className="w-3.5 h-3.5" />
                              {selectedProject.architecture.snippetTitle}
                            </span>
                            <span className="flex gap-1.5">
                              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                            </span>
                          </div>
                          <pre className="p-4 text-xs font-mono text-[#D7E2EA]/90 overflow-x-auto leading-relaxed">
                            <code>{selectedProject.architecture.snippet}</code>
                          </pre>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-6 pt-5 border-t border-white/10">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-[#BBCCD7]/60 mb-3">
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-[#D7E2EA]/20 bg-white/[0.04] px-3 py-1 text-[11px] uppercase tracking-wider text-[#D7E2EA]/85"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Drawer Footer CTA */}
                  {onOpenContact && (
                    <div className="mt-8 rounded-2xl border border-[#BBCCD7]/25 bg-white/[0.03] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-[#D7E2EA]">
                          Like this approach?
                        </p>
                        <p className="text-xs font-light text-[#BBCCD7]/70">
                          Let&apos;s build something tailored for your team or
                          product.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedProject(null);
                          onOpenContact();
                        }}
                        className="rounded-full bg-[#D7E2EA] px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#0C0C0C] hover:bg-white transition-colors shrink-0"
                      >
                        Let&apos;s Talk
                      </button>
                    </div>
                  )}
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
