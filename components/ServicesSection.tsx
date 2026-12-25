"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Code2, Eye, Sparkles } from "lucide-react";
import FadeIn from "./FadeIn";
import { GlassBoltAsset, GlassMechanismAsset } from "./GlassyAssets";

type ServiceCard = {
  id: number;
  number: string;
  title: string;
  tag: string;
  description: string;
  kind: "network" | "chart" | "workflow" | "timeline" | "deploy";
};

const SERVICES: ServiceCard[] = [
  {
    id: 0,
    number: "01",
    title: "Full-Stack Web Apps",
    tag: "Next.js · Node",
    description:
      "End-to-end applications with REST APIs, authentication, and scalable architecture.",
    kind: "network",
  },
  {
    id: 1,
    number: "02",
    title: "Frontend & UI Craft",
    tag: "React · Tailwind",
    description:
      "Responsive interfaces with Shadcn UI, Material UI, Redux, and smooth motion.",
    kind: "chart",
  },
  {
    id: 2,
    number: "03",
    title: "Backend & Databases",
    tag: "Supabase · Prisma",
    description:
      "PostgreSQL, MongoDB, MySQL, role-based access, and safe DB transactions.",
    kind: "workflow",
  },
  {
    id: 3,
    number: "04",
    title: "CMS & E-Commerce",
    tag: "Sanity · Razorpay",
    description:
      "Directus/Sanity CMS pipelines, Razorpay payments, subscriptions, and bookings.",
    kind: "timeline",
  },
  {
    id: 4,
    number: "05",
    title: "Optimization & Deploy",
    tag: "Perf · CI/CD",
    description:
      "Debugging, performance tuning, Git workflows, and production deployments.",
    kind: "deploy",
  },
];

function NetworkIllustration({ active }: { active: boolean }) {
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-1">
      {/* Mini search bar */}
      <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
        <div className="h-2.5 w-2.5 rounded-full border border-[#BBCCD7]/50" />
        <motion.div
          className="h-1.5 rounded-full bg-[#BBCCD7]/30"
          animate={{ width: ["25%", "62%", "38%", "25%"] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Constellation / Architecture graph */}
      <svg
        viewBox="0 0 200 130"
        className="w-full h-auto my-auto overflow-visible"
      >
        <circle
          cx="100"
          cy="65"
          r="46"
          fill="none"
          stroke="rgba(187,204,215,0.12)"
          strokeDasharray="3 4"
        />
        <motion.path
          d="M95 28 L128 70 L94 102 L58 68 Z"
          fill="none"
          stroke={active ? "rgba(187,204,215,0.55)" : "rgba(187,204,215,0.28)"}
          strokeWidth="1.5"
          animate={{ strokeDashoffset: [0, -40] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          strokeDasharray="6 5"
        />
        <path
          d="M95 28 L155 48 M128 70 L162 96 M94 102 L48 106"
          fill="none"
          stroke="rgba(187,204,215,0.16)"
          strokeWidth="1"
        />
        {[
          { cx: 95, cy: 28, delay: 0 },
          { cx: 128, cy: 70, delay: 0.5 },
          { cx: 94, cy: 102, delay: 1 },
          { cx: 58, cy: 68, delay: 1.5 },
        ].map((n, i) => (
          <g key={i}>
            <motion.circle
              cx={n.cx}
              cy={n.cy}
              r="9"
              fill="rgba(187,204,215,0.14)"
              animate={{ scale: [1, 1.55, 1], opacity: [0.55, 0.1, 0.55] }}
              transition={{ duration: 2.6, repeat: Infinity, delay: n.delay }}
              style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
            />
            <circle
              cx={n.cx}
              cy={n.cy}
              r="4.2"
              fill={active ? "#D7E2EA" : "#8E9AA6"}
            />
          </g>
        ))}
        <circle cx="155" cy="48" r="2.5" fill="rgba(187,204,215,0.35)" />
        <circle cx="162" cy="96" r="2.5" fill="rgba(187,204,215,0.35)" />
        <circle cx="48" cy="106" r="2.5" fill="rgba(187,204,215,0.35)" />
      </svg>

      {/* Bottom status bar */}
      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2">
        <div className="flex items-center gap-2 w-3/4">
          <motion.div
            className="h-1.5 rounded-full bg-[#BBCCD7]/45"
            animate={{ width: ["30%", "85%", "55%", "30%"] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="h-2.5 w-2.5 rounded-full bg-[#BBCCD7]"
        />
      </div>
    </div>
  );
}

function ChartIllustration({ active }: { active: boolean }) {
  const bars = [
    { h: 36, delay: 0 },
    { h: 52, delay: 0.12 },
    { h: 44, delay: 0.24 },
    { h: 68, delay: 0.36 },
    { h: 60, delay: 0.48 },
    { h: 86, delay: 0.6, highlight: true },
    { h: 58, delay: 0.72 },
  ];

  return (
    <div className="relative w-full h-full flex gap-2 p-1">
      {/* Mini left sidebar rail */}
      <div className="w-6 rounded-lg border border-white/10 bg-white/[0.03] flex flex-col items-center gap-2 py-2.5 shrink-0">
        {[0, 1, 2, 3, 4].map((idx) => (
          <motion.div
            key={idx}
            className="w-3 h-3 rounded-sm"
            animate={{
              backgroundColor:
                idx === 1
                  ? ["#D7E2EA", "#646973", "#D7E2EA"]
                  : [
                      "rgba(187,204,215,0.16)",
                      "rgba(187,204,215,0.34)",
                      "rgba(187,204,215,0.16)",
                    ],
            }}
            transition={{ duration: 2.8, repeat: Infinity, delay: idx * 0.25 }}
          />
        ))}
      </div>

      {/* Main dashboard canvas */}
      <div className="flex-1 flex flex-col gap-2">
        {/* Top KPI pills */}
        <div className="grid grid-cols-2 gap-2">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="rounded-lg border border-white/10 bg-white/[0.03] p-2 flex flex-col gap-1.5"
            >
              <motion.div
                className="h-1.5 rounded-full bg-[#D7E2EA]/70"
                animate={{
                  width:
                    i === 0 ? ["45%", "78%", "45%"] : ["60%", "38%", "60%"],
                }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <div className="h-1 w-1/2 rounded-full bg-white/15" />
            </div>
          ))}
        </div>

        {/* Animated Bar Chart + Trend Curve */}
        <div className="relative flex-1 rounded-xl border border-white/10 bg-white/[0.02] px-2.5 pt-4 pb-2 flex items-end justify-between gap-1.5 overflow-hidden">
          {bars.map((bar, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-t-md"
              style={{
                background: bar.highlight
                  ? active
                    ? "linear-gradient(180deg, #D7E2EA 0%, #646973 100%)"
                    : "linear-gradient(180deg, #BBCCD7 0%, #4b5059 100%)"
                  : "rgba(187, 204, 215, 0.24)",
                boxShadow:
                  bar.highlight && active
                    ? "0 0 16px rgba(187,204,215,0.45)"
                    : "none",
              }}
              animate={{
                height: [
                  `${bar.h * 0.55}%`,
                  `${bar.h}%`,
                  `${bar.h * 0.72}%`,
                  `${bar.h}%`,
                ],
              }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                delay: bar.delay,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Animated trend line SVG overlay */}
          <svg
            viewBox="0 0 160 80"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full p-2"
          >
            <motion.path
              d="M4 62 Q38 40, 68 48 T120 20 T156 14"
              fill="none"
              stroke="#D7E2EA"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="240"
              initial={{ strokeDashoffset: 180, opacity: 0.7 }}
              animate={{
                strokeDashoffset: [180, 0, 180],
                opacity: [0.45, 0.95, 0.45],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </svg>
        </div>

        {/* Mini footer rows */}
        <div className="flex flex-col gap-1.5 px-1">
          {[0, 1].map((r) => (
            <div key={r} className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-[#BBCCD7]/55" />
              <motion.div
                className="h-1.5 rounded-full bg-white/15"
                animate={{
                  width:
                    r === 0 ? ["40%", "65%", "40%"] : ["55%", "32%", "55%"],
                }}
                transition={{ duration: 3.2, repeat: Infinity, delay: r * 0.4 }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WorkflowIllustration({ active }: { active: boolean }) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-1">
      {/* Top status pill */}
      <div className="mb-3 flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 w-36">
        <motion.div
          className="h-2 w-2 rounded-full bg-[#D7E2EA]"
          animate={{ opacity: [1, 0.35, 1], scale: [1, 0.85, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <motion.div
          className="h-1.5 rounded-full bg-[#BBCCD7]/45"
          animate={{ width: ["35%", "78%", "35%"] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Interactive Node Graph */}
      <svg viewBox="0 0 220 175" className="w-full h-auto overflow-visible">
        {/* Static guide connectors */}
        <path
          d="M52 28 H168 M110 28 C110 56, 74 56, 74 82 M110 28 C110 56, 146 56, 146 82 M74 82 C74 110, 110 110, 110 132 M146 82 C146 110, 110 110, 110 132 M74 82 C74 108, 42 108, 42 132 M146 82 C146 108, 178 108, 178 132 M110 132 V160"
          fill="none"
          stroke="rgba(187,204,215,0.18)"
          strokeWidth="1.5"
        />

        {/* Animated glowing marching data path */}
        <motion.path
          d="M110 28 C110 56, 74 56, 74 82 C74 110, 110 110, 110 132"
          fill="none"
          stroke={active ? "#D7E2EA" : "#8E9AA6"}
          strokeWidth="2.2"
          strokeDasharray="6 6"
          animate={{ strokeDashoffset: [24, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
        />

        {/* Outer muted nodes */}
        {[
          { x: 34, y: 14 },
          { x: 150, y: 14 },
          { x: 128, y: 68 },
          { x: 24, y: 118 },
          { x: 160, y: 118 },
          { x: 92, y: 148 },
        ].map((n, i) => (
          <g key={i}>
            <rect
              x={n.x}
              y={n.y}
              width="36"
              height="26"
              rx="8"
              fill="#14161A"
              stroke="rgba(187,204,215,0.18)"
              strokeWidth="1.2"
            />
            <circle
              cx={n.x + 18}
              cy={n.y + 13}
              r="4.5"
              fill="rgba(187,204,215,0.22)"
            />
          </g>
        ))}

        {/* Active pulsing spotlight nodes */}
        {[
          { x: 92, y: 14, delay: 0 },
          { x: 56, y: 68, delay: 0.45 },
          { x: 92, y: 118, delay: 0.9 },
        ].map((n, i) => (
          <g key={`act-${i}`}>
            <motion.rect
              x={n.x}
              y={n.y}
              width="36"
              height="26"
              rx="8"
              fill="#181B22"
              stroke={active ? "#D7E2EA" : "#8E9AA6"}
              strokeWidth="1.6"
              animate={{ opacity: [0.72, 1, 0.72] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: n.delay }}
            />
            <motion.circle
              cx={n.x + 18}
              cy={n.y + 13}
              r="5"
              fill={active ? "#D7E2EA" : "#BBCCD7"}
              animate={{ scale: [0.9, 1.25, 0.9] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: n.delay }}
              style={{ transformOrigin: `${n.x + 18}px ${n.y + 13}px` }}
            />
          </g>
        ))}

        {/* Floating silver cursor pointer */}
        <motion.g
          animate={{
            x: [0, 12, -4, 0],
            y: [0, 8, -2, 0],
          }}
          transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M72 18 L86 24 L79 27 L76 34 Z"
            fill="#BBCCD7"
            stroke="#0C0C0C"
            strokeWidth="1"
          />
        </motion.g>
      </svg>
    </div>
  );
}

function TimelineIllustration({ active }: { active: boolean }) {
  const activeIndices = [2, 5, 8, 12];
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-1 gap-3">
      {/* Mini booking calendar grid */}
      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-2.5">
        <div className="h-1.5 w-14 rounded-full bg-[#BBCCD7]/35 mb-2.5" />
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: 14 }).map((_, i) => {
            const isHighlighted = activeIndices.includes(i);
            return (
              <motion.div
                key={i}
                className="aspect-square rounded-[4px]"
                animate={
                  isHighlighted
                    ? {
                        backgroundColor: [
                          "rgba(215,226,234,0.18)",
                          active ? "#D7E2EA" : "#9AA8B5",
                          "rgba(215,226,234,0.18)",
                        ],
                      }
                    : undefined
                }
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  delay: i * 0.25,
                }}
                style={{
                  backgroundColor: isHighlighted
                    ? "rgba(215,226,234,0.55)"
                    : "rgba(255,255,255,0.06)",
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Live notification timeline */}
      <div className="flex flex-col gap-2.5 px-1">
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="flex items-center gap-2.5">
            <motion.div
              className="h-2.5 w-2.5 rounded-full border border-[#D7E2EA]/70 shrink-0"
              animate={{
                scale: [1, 1.3, 1],
                backgroundColor: [
                  "rgba(215,226,234,0)",
                  "rgba(215,226,234,0.85)",
                  "rgba(215,226,234,0)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, delay: row * 0.6 }}
            />
            <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2 flex items-center gap-2 overflow-hidden">
              <div className="h-2 w-2 rounded-sm bg-[#BBCCD7]/35 shrink-0" />
              <motion.div
                className="h-1.5 rounded-full bg-[#D7E2EA]/55"
                animate={{ width: ["22%", "82%", "45%", "22%"] }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  delay: row * 0.4,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DeployIllustration({ active }: { active: boolean }) {
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-1 gap-2.5">
      {/* Header bar */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-3.5 rounded-md border border-[#BBCCD7]/35 bg-white/[0.05]" />
          <div className="h-1.5 w-20 rounded-full bg-[#BBCCD7]/35" />
        </div>
        <motion.div
          className="h-1.5 w-1.5 rounded-full bg-[#D7E2EA]"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.3, repeat: Infinity }}
        />
      </div>

      {/* Form / Terminal pipeline card */}
      <div className="flex-1 rounded-xl border border-white/10 bg-white/[0.02] p-3 flex flex-col justify-between gap-2.5">
        <div className="flex flex-col gap-2">
          <div className="h-5 rounded-md border border-white/10 bg-white/[0.03] px-2 flex items-center">
            <motion.div
              className="h-1.5 rounded-full bg-white/25"
              animate={{ width: ["25%", "65%", "25%"] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </div>
          <div className="h-7 rounded-md border border-[#BBCCD7]/35 bg-white/[0.04] px-2.5 flex items-center gap-1.5">
            <motion.div
              className="h-1.5 rounded-full bg-[#D7E2EA]/65"
              animate={{ width: ["18%", "72%", "72%", "18%"] }}
              transition={{
                duration: 3.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="h-3 w-[1.5px] bg-[#D7E2EA]"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
            />
          </div>
          <div className="h-5 rounded-md border border-white/10 bg-white/[0.03] px-2 flex items-center">
            <motion.div
              className="h-1.5 rounded-full bg-white/20"
              animate={{ width: ["50%", "30%", "50%"] }}
              transition={{ duration: 3.2, repeat: Infinity }}
            />
          </div>
        </div>

        {/* Animated deploy progress pill */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: active
                  ? "linear-gradient(90deg, #646973, #D7E2EA)"
                  : "rgba(187,204,215,0.45)",
              }}
              animate={{ width: ["12%", "96%", "12%"] }}
              transition={{
                duration: 3.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
          <div className="h-5 w-12 rounded-md border border-[#BBCCD7]/35 bg-white/[0.05]" />
        </div>
      </div>
    </div>
  );
}

function CardVisual({
  kind,
  active,
}: {
  kind: ServiceCard["kind"];
  active: boolean;
}) {
  switch (kind) {
    case "network":
      return <NetworkIllustration active={active} />;
    case "chart":
      return <ChartIllustration active={active} />;
    case "workflow":
      return <WorkflowIllustration active={active} />;
    case "timeline":
      return <TimelineIllustration active={active} />;
    case "deploy":
      return <DeployIllustration active={active} />;
  }
}

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isPaused, setIsPaused] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const wheelLock = useRef(false);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SERVICES.length) % SERVICES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SERVICES.length);
  };

  // Auto-advance every 3 seconds (pauses on hover/drag)
  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
    }, 3000);
    return () => clearInterval(id);
  }, [isPaused]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    setIsPaused(true);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current !== null) {
      const dx = e.clientX - dragStartX.current;
      if (dx < -45) handleNext();
      else if (dx > 45) handlePrev();
      dragStartX.current = null;
    }
    setIsPaused(false);
  };

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 20) {
      e.preventDefault();
      if (wheelLock.current) return;
      wheelLock.current = true;
      if (e.deltaX > 0) handleNext();
      else handlePrev();
      setTimeout(() => {
        wheelLock.current = false;
      }, 450);
    }
  };

  // Compute relative circular offset (-2, -1, 0, +1, +2)
  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > 2) diff -= SERVICES.length;
    if (diff < -2) diff += SERVICES.length;
    return diff;
  };

  return (
    <section
      id="services"
      className="relative z-10 bg-transparent text-[#D7E2EA] py-20 sm:py-24 md:py-28 overflow-hidden"
    >
      {/* Subtle silver ambient glow behind center card */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[520px] rounded-full blur-[130px] opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(187,204,215,0.5) 0%, rgba(100,105,115,0.12) 55%, transparent 78%)",
        }}
      />

      {/* Floating Glassy 3D Assets (unique to Services) */}
      <GlassMechanismAsset
        className="hidden md:block absolute top-14 right-[3%] lg:right-[5%] w-[125px] lg:w-[165px] z-0 opacity-90"
        floatDelay={0.2}
      />
      <GlassBoltAsset
        className="hidden md:block absolute bottom-12 left-[3%] lg:left-[5%] w-[120px] lg:w-[155px] z-0 opacity-90"
        floatDelay={0.9}
      />

      <div className="relative z-10 w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <FadeIn
          y={40}
          className="mb-10 sm:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-white/10 pb-6"
        >
          <div className="text-left">
            <p className="text-[11px] uppercase tracking-[0.4em] text-[#BBCCD7]/60 mb-2 font-light">
              02 &nbsp;/&nbsp; Capabilities
            </p>
            <h2
              className="leading-[0.95] tracking-tight"
              style={{ fontSize: "clamp(2.8rem, 8.5vw, 108px)" }}
            >
              <span className="font-light text-[#D7E2EA] mr-3 sm:mr-4">
                What I
              </span>
              <span className="font-stylish hero-heading pr-2">craft</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-light text-[#BBCCD7]/65 max-w-xs md:text-right leading-relaxed">
            Interactive full-stack services — click or swipe any card to explore
            live previews.
          </p>
        </FadeIn>

        {/* Fanned 5-Card Interactive Showcase */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            dragStartX.current = null;
            setIsPaused(false);
          }}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            dragStartX.current = null;
            setIsPaused(false);
          }}
          onWheel={onWheel}
          className="relative h-[440px] sm:h-[490px] md:h-[520px] flex items-center justify-center touch-pan-y cursor-grab active:cursor-grabbing"
        >
          {SERVICES.map((service, idx) => {
            const offset = getOffset(idx);
            const isActive = offset === 0;
            const absOffset = Math.abs(offset);

            const xTranslate = offset * 248;
            const scale = isActive ? 1.04 : absOffset === 1 ? 0.86 : 0.72;
            const opacity = isActive ? 1 : absOffset === 1 ? 0.74 : 0.34;
            const zIndex = 30 - absOffset * 10;

            return (
              <motion.article
                key={service.id}
                onClick={() => setActiveIndex(idx)}
                initial={false}
                animate={{
                  x: xTranslate,
                  scale,
                  opacity,
                }}
                transition={{
                  type: "spring",
                  stiffness: 240,
                  damping: 26,
                }}
                style={{
                  zIndex,
                  backgroundImage:
                    "radial-gradient(rgba(187,204,215,0.14) 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                  boxShadow: isActive
                    ? "0 0 0 1px rgba(187,204,215,0.55), 0 0 55px rgba(187,204,215,0.2)"
                    : "0 0 0 1px rgba(215,226,234,0.12)",
                }}
                className={`absolute w-[250px] sm:w-[275px] md:w-[295px] h-[390px] sm:h-[430px] md:h-[455px] rounded-[28px] bg-[#111215]/95 backdrop-blur-sm p-4 sm:p-5 flex flex-col justify-between cursor-pointer select-none transition-shadow duration-300 ${
                  absOffset === 2 ? "hidden sm:flex" : "flex"
                }`}
              >
                {/* Card Top Header */}
                <div className="flex items-center justify-between">
                  <div className="h-9 w-9 rounded-full border border-[#D7E2EA]/25 bg-white/[0.04] flex items-center justify-center text-[11px] font-semibold tracking-wider text-[#D7E2EA]">
                    AR
                  </div>
                  <div className="flex items-start gap-1">
                    <span className="text-3xl sm:text-4xl font-semibold leading-none tracking-tight text-[#D7E2EA]">
                      {service.number}
                    </span>
                    <Sparkles
                      className={`w-3.5 h-3.5 mt-0.5 ${
                        isActive ? "text-[#BBCCD7]" : "text-[#646973]"
                      }`}
                    />
                  </div>
                </div>

                {/* Live Animated Illustration */}
                <div className="flex-1 my-4 overflow-hidden">
                  <CardVisual kind={service.kind} active={isActive} />
                </div>

                {/* Card Bottom Info */}
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg sm:text-xl font-medium tracking-tight text-[#D7E2EA] leading-tight">
                    {service.title}
                  </h3>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="rounded-full border border-[#D7E2EA]/20 px-2 py-0.5 text-[10px] font-medium text-[#D7E2EA]/80">
                        {service.number}
                      </span>
                      <span className="rounded-full border border-[#D7E2EA]/15 bg-white/[0.03] px-2.5 py-0.5 text-[10px] text-[#BBCCD7]/80 truncate">
                        {service.tag}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[#D7E2EA]/60 shrink-0">
                      <Eye
                        className={`w-3.5 h-3.5 ${
                          isActive ? "text-[#BBCCD7]" : "text-[#D7E2EA]/45"
                        }`}
                      />
                      <Code2 className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Active Service Description */}
        <div className="mt-6 sm:mt-8 flex flex-col items-center">
          <p className="text-center text-sm sm:text-base font-light text-[#D7E2EA]/75 max-w-xl min-h-[2.75rem]">
            {SERVICES[activeIndex].description}
          </p>
        </div>
      </div>
    </section>
  );
}
