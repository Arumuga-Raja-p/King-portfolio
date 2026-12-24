"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Code2, Rocket, Sparkles } from "lucide-react"
import TechLogo from "@/components/TechLogo"
import { SectionLabel } from "@/components/ui"

const CAPABILITIES = [
  {
    icon: Code2,
    index: "01",
    title: "Frontend engineering",
    body: "Fast, responsive and accessible interfaces built with React and Next.js — from design systems and CMS-driven pages to motion and 3D interactions that feel alive.",
    items: ["React.js / Next.js / TypeScript", "Tailwind CSS / Shadcn UI / MUI", "Framer Motion / Lenis / Three.js"],
  },
  {
    icon: Sparkles,
    index: "02",
    title: "Backend & data",
    body: "Production APIs and data models that stay reliable: authentication, payments, bookings and content pipelines, designed cleanly and shipped with care.",
    items: ["Node.js / Express.js / REST APIs", "PostgreSQL / Supabase / Prisma ORM", "MongoDB / MySQL / Razorpay"],
  },
  {
    icon: Rocket,
    index: "03",
    title: "Product & delivery",
    body: "Third-party services kept behind clean abstractions so new providers never touch core logic — plus debugging, performance work and staging-to-production releases.",
    items: ["Sanity / Directus CMS integration", "Razorpay payment flows", "Git / GitHub / Deployment"],
  },
]

const VALUES = [
  { index: "01", title: "Reliable over clever" },
  { index: "02", title: "Tested before it ships" },
  { index: "03", title: "Built to be extended" },
]

const ORBIT_BADGES = [
  { logo: "react", className: "left-[8%] top-[20%]", delay: "0s", size: "h-14 w-14" },
  { logo: "next", className: "left-[76%] top-[14%]", delay: "0.9s", size: "h-12 w-12" },
  { logo: "postgres", className: "left-[6%] top-[50%]", delay: "1.6s", size: "h-11 w-11" },
  { logo: "ts", className: "left-[20%] top-[72%]", delay: "0.5s", size: "h-14 w-14" },
  { logo: "node", className: "left-[78%] top-[75%]", delay: "1.2s", size: "h-12 w-12" },
  { logo: "tailwind", className: "left-[83%] top-[44%]", delay: "2s", size: "h-11 w-11" },
] as const

function OrbitVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-[28px] bg-[#0b100a] shadow-[0_34px_90px_-36px_rgba(16,18,15,0.55)]">
      {/* Green ambient light */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(58%_52%_at_50%_50%,rgba(183,243,74,0.2)_0%,rgba(79,107,47,0.12)_38%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(70%_70%_at_50%_50%,#000,transparent_100%)]"
      />

      {/* Orbit rings */}
      <svg
        viewBox="0 0 500 500"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <ellipse
          cx="250"
          cy="250"
          rx="208"
          ry="86"
          stroke="#b7f34a"
          strokeOpacity="0.55"
          strokeWidth="1"
          transform="rotate(-24 250 250)"
        />
        <ellipse
          cx="250"
          cy="250"
          rx="214"
          ry="92"
          stroke="#b7f34a"
          strokeOpacity="0.32"
          strokeWidth="1"
          transform="rotate(34 250 250)"
        />
        <ellipse
          cx="250"
          cy="250"
          rx="196"
          ry="104"
          stroke="#b7f34a"
          strokeOpacity="0.2"
          strokeWidth="1"
          transform="rotate(82 250 250)"
        />
        {[
          [84, 148],
          [404, 322],
          [352, 78],
          [148, 408],
          [58, 262],
          [438, 196],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="3" fill="#b7f34a" fillOpacity="0.85" />
        ))}
      </svg>

      {/* Portrait */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[50%] w-[50%] overflow-hidden rounded-full border border-lime/35 bg-[radial-gradient(circle_at_50%_34%,#33401f_0%,#141a0f_58%,#090c08_100%)] shadow-[0_0_70px_rgba(183,243,74,0.2),inset_0_0_30px_rgba(0,0,0,0.5)]"
        >
          <Image
            src="/profile.png"
            alt="Arumuga Raja P"
            fill
            sizes="(max-width: 1024px) 56vw, 280px"
            className="scale-[1.24] translate-y-[6%] object-cover"
          />
        </motion.div>
      </div>

      {/* Floating tech badges */}
      {ORBIT_BADGES.map((b) => (
        <div
          key={b.logo}
          style={{ animationDelay: b.delay }}
          className={`absolute ${b.className} ${b.size} flex animate-floaty items-center justify-center rounded-full border border-white/10 bg-[#10160d]/90 shadow-[0_14px_34px_rgba(0,0,0,0.5)] backdrop-blur`}
        >
          <TechLogo
            name={b.logo}
            className={b.logo === "ts" ? "h-8 w-8 text-[13px]" : "h-7 w-7 text-[11px]"}
          />
        </div>
      ))}
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-paper text-ink">
      <div className="mx-auto max-w-[1320px] px-6 py-24 md:px-10 lg:px-12 lg:py-32">
        <SectionLabel index="03" tone="ink">
          About
        </SectionLabel>
        <h2 className="mt-6 max-w-[12ch] font-sans text-[clamp(2.55rem,5.6vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.035em] text-ink">
          Full-stack at heart,
          <br />
          <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.01em] text-moss">
            craft in every detail.
          </span>
        </h2>

        <div className="mt-14 h-px w-full bg-ink/10" />

        <div className="grid gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-20">
          <div>
            <p className="max-w-[24ch] font-sans text-[clamp(1.55rem,2.7vw,2.2rem)] font-medium leading-[1.24] tracking-[-0.025em] text-ink">
              I enjoy turning complex product requirements into clean APIs, fast interfaces and experiences that{" "}
              <span className="font-serif text-[1.1em] font-normal italic tracking-[-0.01em] text-moss">
                actually hold up.
              </span>
            </p>

            <div className="mt-8 max-w-[560px] space-y-5 text-[15px] leading-[1.75] text-ink/65">
              <p>
                As a Full-Stack Developer at StejasSYS, I work on Mahasya — a
                production wellness and e-commerce platform with health
                assessments, treatment plans, subscriptions, product purchases,
                doctor consultation booking and CMS-driven content. I build
                across Next.js, React, TypeScript, PostgreSQL, Prisma, Supabase
                and Razorpay.
              </p>
              <p>
                Before that I was a Front-End Development Intern at ICANIO
                Technologies, building a task management app with React, Redux
                and Material UI. I hold a B.E. in Computer Science from SCAD
                College of Engineering and Technology (2025). Based in
                Tirunelveli, Tamil Nadu — open to full-stack roles on-site,
                hybrid or remote.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma"].map(
                (tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-ink/15 px-3.5 py-1.5 font-mono text-[11px] text-ink/70"
                  >
                    {tool}
                  </span>
                )
              )}
            </div>
          </div>

          <OrbitVisual />
        </div>

        <div className="h-px w-full bg-ink/10" />

        {/* Capabilities */}
        <div className="grid md:grid-cols-3">
          {CAPABILITIES.map((cap, i) => {
            const Icon = cap.icon
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`py-10 md:px-8 md:py-12 ${
                  i === 0 ? "md:pl-0" : "md:border-l md:border-ink/10"
                } ${i < CAPABILITIES.length - 1 ? "border-b border-ink/10 md:border-b-0" : ""}`}
              >
                <div className="flex items-center justify-between text-moss">
                  <Icon className="h-6 w-6" strokeWidth={1.6} />
                  <span className="font-mono text-[11px] text-ink/40">/{cap.index}</span>
                </div>
                <h3 className="mt-7 font-sans text-[24px] font-medium leading-tight tracking-[-0.025em] text-ink">
                  {cap.title}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.7] text-ink/60">{cap.body}</p>
                <ul className="mt-6 space-y-2.5">
                  {cap.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-mono text-[11.5px] leading-relaxed text-ink/75"
                    >
                      <ArrowRight className="mt-[3px] h-3 w-3 shrink-0 text-moss" strokeWidth={2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>

        <div className="h-px w-full bg-ink/10" />

        {/* Values */}
        <div className="grid gap-6 pb-2 pt-10 lg:grid-cols-[1fr_2fr] lg:gap-10">
          <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-ink/45">
            My work is guided by
          </p>
          <div className="grid gap-7 sm:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.index}>
                <span className="font-mono text-[10px] tracking-[0.16em] text-moss">{v.index}</span>
                <p className="mt-2 text-[17px] font-medium tracking-[-0.015em] text-ink">
                  {v.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
