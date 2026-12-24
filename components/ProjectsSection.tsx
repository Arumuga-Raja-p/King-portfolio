"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import FadeIn from "./FadeIn";
import LiveProjectButton from "./LiveProjectButton";

type ProjectCardData = {
  number: string;
  category: string;
  name: string;
  description: string;
  tech: string[];
  liveUrl: string;
  images: {
    col1Top: string;
    col1Bottom: string;
    col2: string;
  };
};

const PROJECT_CARDS: ProjectCardData[] = [
  {
    number: "01",
    category: "Full-Stack",
    name: "Real Estate CRM",
    description:
      "Lead management with a seven-stage sales pipeline, property inventory, booking management, dashboards, and role-based access preventing duplicate bookings.",
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    liveUrl: "https://github.com/Arumuga-Raja-p",
    images: {
      col1Top:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
      col1Bottom:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
      col2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
    },
  },
  {
    number: "02",
    category: "Client",
    name: "Vinspire",
    description:
      "Responsive website for an interior design studio with Sanity CMS content management, custom UI sections, and interactive visual polish.",
    tech: ["Next.js", "TypeScript", "Sanity CMS", "Shadcn UI"],
    liveUrl: "https://www.vinspire.com.sg",
    images: {
      col1Top:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
      col1Bottom:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
      col2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
    },
  },
  {
    number: "03",
    category: "Client",
    name: "Green Homes Property",
    description:
      "Modern real estate web platform with responsive sections and dynamic listings managed seamlessly through Sanity CMS and Tailwind CSS.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Material UI"],
    liveUrl: "https://www.greenhomesproperty.com",
    images: {
      col1Top:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
      col1Bottom:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
      col2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
    },
  },
];

type StickyCardProps = {
  project: ProjectCardData;
  index: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
};

function StickyCard({
  project,
  index,
  progress,
  range,
  targetScale,
}: StickyCardProps) {
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div className="h-[85vh] flex items-start justify-center sticky top-24 md:top-32">
      <motion.div
        style={{
          scale,
          top: `${index * 28}px`,
          transformOrigin: "top center",
        }}
        className="relative w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-2xl"
      >
        {/* Top Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 mb-5 sm:mb-7 px-2">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span
              className="font-black leading-none text-[#D7E2EA] shrink-0"
              style={{ fontSize: "clamp(3rem, 8vw, 110px)" }}
            >
              {project.number}
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#BBCCD7]/70 font-medium">
                {project.category} · {project.tech.slice(0, 3).join(" / ")}
              </span>
              <h3
                className="font-bold uppercase text-[#D7E2EA] leading-tight tracking-wide"
                style={{ fontSize: "clamp(1.25rem, 3vw, 2.5rem)" }}
              >
                {project.name}
              </h3>
              <p className="hidden md:block text-sm text-[#D7E2EA]/65 font-light max-w-xl leading-snug">
                {project.description}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <LiveProjectButton href={project.liveUrl} />
          </div>
        </div>

        {/* Bottom Row — 2 column image grid */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-5">
          {/* Left column (40%) */}
          <div className="w-full sm:w-[40%] flex flex-col gap-3 sm:gap-4 md:gap-5">
            <div
              className="w-full overflow-hidden rounded-[32px] sm:rounded-[40px] md:rounded-[50px] bg-[#161616]"
              style={{ height: "clamp(130px, 16vw, 230px)" }}
            >
              <img
                src={project.images.col1Top}
                alt={`${project.name} preview 1`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div
              className="w-full overflow-hidden rounded-[32px] sm:rounded-[40px] md:rounded-[50px] bg-[#161616]"
              style={{ height: "clamp(160px, 22vw, 340px)" }}
            >
              <img
                src={project.images.col1Bottom}
                alt={`${project.name} preview 2`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Right column (60%) */}
          <div className="w-full sm:w-[60%] overflow-hidden rounded-[32px] sm:rounded-[40px] md:rounded-[50px] bg-[#161616] min-h-[220px]">
            <img
              src={project.images.col2}
              alt={`${project.name} showcase`}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-4 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20"
    >
      <FadeIn
        y={40}
        className="max-w-6xl mx-auto mb-10 sm:mb-14 md:mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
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
            <span className="font-semibold text-[#D7E2EA] mr-3 sm:mr-4">Selected</span>
            <span className="font-stylish hero-heading pr-2">Projects</span>
          </h2>
        </div>
      </FadeIn>

      <div className="relative">
        {PROJECT_CARDS.map((project, index) => {
          const targetScale = 1 - (PROJECT_CARDS.length - 1 - index) * 0.03;
          return (
            <StickyCard
              key={project.number}
              project={project}
              index={index}
              progress={scrollYProgress}
              range={[index * 0.25, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </section>
  );
}
