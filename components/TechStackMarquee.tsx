"use client"

import React from "react"

type TechItem = {
  name: string
  icon: React.ReactNode
}

const ICON_CLS = "h-[1.08em] w-[1.08em] shrink-0 block"

const STACK: TechItem[] = [
  {
    name: "Next.js",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <circle cx="64" cy="64" r="60" fill="#000" stroke="#D7E2EA" strokeWidth="5" />
        <path
          d="M45 90V38h10l41 53"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="83" y1="38" x2="83" y2="70" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "React",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <circle cx="64" cy="64" r="11" fill="#61DAFB" />
        <g fill="none" stroke="#61DAFB" strokeWidth="6">
          <ellipse cx="64" cy="64" rx="54" ry="21" />
          <ellipse cx="64" cy="64" rx="54" ry="21" transform="rotate(60 64 64)" />
          <ellipse cx="64" cy="64" rx="54" ry="21" transform="rotate(120 64 64)" />
        </g>
      </svg>
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <rect x="6" y="6" width="116" height="116" rx="18" fill="#3178C6" />
        <text
          x="108"
          y="102"
          textAnchor="end"
          fill="#FFFFFF"
          fontSize="58"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          TS
        </text>
      </svg>
    ),
  },
  {
    name: "JavaScript",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <rect x="6" y="6" width="116" height="116" rx="18" fill="#F7DF1E" />
        <text
          x="108"
          y="102"
          textAnchor="end"
          fill="#0C0C0C"
          fontSize="58"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <path
          fill="#38BDF8"
          d="M64 26c-17.1 0-27.7 8.5-32 25.6 6.4-8.5 13.9-11.7 22.4-9.6 4.9 1.2 8.4 4.8 12.2 8.7 6.3 6.4 13.5 13.8 29.4 13.8 17.1 0 27.7-8.5 32-25.6-6.4 8.5-13.9 11.7-22.4 9.6-4.9-1.2-8.4-4.8-12.2-8.7C87.1 33.4 79.9 26 64 26zM32 64.5c-17.1 0-27.7 8.5-32 25.6 6.4-8.5 13.9-11.7 22.4-9.6 4.9 1.2 8.4 4.8 12.2 8.7 6.3 6.4 13.5 13.8 29.4 13.8 17.1 0 27.7-8.5 32-25.6-6.4 8.5-13.9 11.7-22.4 9.6-4.9-1.2-8.4-4.8-12.2-8.7C55.1 71.9 47.9 64.5 32 64.5z"
        />
      </svg>
    ),
  },
  {
    name: "Node.js",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <polygon points="64,6 116,35 116,93 64,122 12,93 12,35" fill="#539E43" />
        <polygon points="64,22 102,43 102,85 64,106 26,85 26,43" fill="#3C873A" />
        <text
          x="64"
          y="78"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="40"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    name: "Express.js",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <circle cx="64" cy="64" r="56" fill="none" stroke="#D7E2EA" strokeWidth="6" />
        <text
          x="64"
          y="80"
          textAnchor="middle"
          fill="#D7E2EA"
          fontSize="50"
          fontWeight="600"
          fontFamily="Georgia, serif"
        >
          ex
        </text>
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <path
          fill="#336791"
          d="M64 10c-28 0-48 18-48 44 0 22 12 38 30 43v17c0 6 10 8 14 2l8-13c24-2 44-21 44-49 0-26-20-44-48-44z"
        />
        <circle cx="48" cy="52" r="7" fill="#FFFFFF" />
        <circle cx="49" cy="52" r="3.2" fill="#0C0C0C" />
        <circle cx="80" cy="52" r="7" fill="#FFFFFF" />
        <circle cx="79" cy="52" r="3.2" fill="#0C0C0C" />
        <path
          d="M52 72c6 7 18 7 24 0"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Supabase",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <path
          d="M72 118c-3.5 4.4-10.6 2-10.8-3.6L58 68h48c8.8 0 13.7 10.2 8.2 17.1L72 118z"
          fill="#3ECF8E"
        />
        <path
          d="M56 10c3.5-4.4 10.6-2 10.8 3.6L70 60H22c-8.8 0-13.7-10.2-8.2-17.1L56 10z"
          fill="#24B47E"
        />
      </svg>
    ),
  },
  {
    name: "Prisma",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <path
          d="M66 10L16 92l44 26 52-18L66 10zm-2 22l32 58-34 12V32z"
          fill="#D7E2EA"
        />
      </svg>
    ),
  },
  {
    name: "MongoDB",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <path
          d="M64 8C42 36 32 58 32 76c0 22 14 36 29 42v6h6v-6c15-6 29-20 29-42 0-18-10-40-32-68z"
          fill="#47A248"
        />
        <path d="M64 8v110c15-6 29-20 29-42 0-18-10-40-29-68z" fill="#59B45A" />
        <line x1="64" y1="36" x2="64" y2="112" stroke="#DDF5DD" strokeWidth="4" />
      </svg>
    ),
  },
  {
    name: "Redux",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <g fill="none" stroke="#9B6EF3" strokeWidth="7">
          <circle cx="64" cy="64" r="44" strokeDasharray="165 40" />
          <ellipse cx="64" cy="64" rx="46" ry="20" transform="rotate(-35 64 64)" />
          <ellipse cx="64" cy="64" rx="46" ry="20" transform="rotate(35 64 64)" />
        </g>
        <circle cx="64" cy="34" r="8" fill="#9B6EF3" />
        <circle cx="38" cy="84" r="8" fill="#9B6EF3" />
        <circle cx="90" cy="84" r="8" fill="#9B6EF3" />
      </svg>
    ),
  },
  {
    name: "Razorpay",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <polygon points="78,10 58,66 102,42 74,118 46,118 68,58 28,80" fill="#3395FF" />
      </svg>
    ),
  },
  {
    name: "Sanity CMS",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <rect x="10" y="10" width="108" height="108" rx="22" fill="#F03E2F" />
        <path
          d="M42 46c0-10 10-16 24-16 14 0 22 6 24 16H74c-2-4-5-6-9-6-5 0-8 2-8 5 0 4 4 6 14 8 15 3 22 10 22 21 0 12-10 20-26 20-16 0-26-7-28-19h16c2 6 6 9 12 9 6 0 10-3 10-7 0-4-4-6-13-8-14-3-22-9-22-21z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: "Directus",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <circle cx="64" cy="64" r="56" fill="#6644FF" />
        <path
          d="M38 78c6-18 18-30 34-34 8-2 16 1 20 8-12 2-20 8-24 18 8-2 16-1 22 4-10 10-28 16-52 4z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: "Material UI",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <path
          d="M12 26l34 20v38L28 74V48L12 38V26zm0 0l34 20 34-20v38L46 84 12 64V26zm104 0L82 46v38l18-10V48l16-10V26z"
          fill="#007FFF"
        />
        <path d="M46 84l34 20 36-20v-18L80 86 46 66v18z" fill="#0059B2" />
      </svg>
    ),
  },
  {
    name: "Git",
    icon: (
      <svg viewBox="0 0 128 128" className={ICON_CLS} aria-hidden="true">
        <rect
          x="22"
          y="22"
          width="84"
          height="84"
          rx="16"
          transform="rotate(45 64 64)"
          fill="#F05032"
        />
        <line x1="50" y1="36" x2="78" y2="64" stroke="#FFFFFF" strokeWidth="7" />
        <line x1="64" y1="50" x2="64" y2="90" stroke="#FFFFFF" strokeWidth="7" />
        <circle cx="50" cy="36" r="8" fill="#FFFFFF" />
        <circle cx="64" cy="50" r="8" fill="#FFFFFF" />
        <circle cx="78" cy="64" r="8" fill="#FFFFFF" />
        <circle cx="64" cy="88" r="8" fill="#FFFFFF" />
      </svg>
    ),
  },
]

export default function TechStackMarquee() {
  const track = [...STACK, ...STACK]

  return (
    <section
      aria-label="Tech stack"
      className="relative z-20 w-full overflow-hidden pt-7 pb-11 sm:pt-8 sm:pb-12"
      style={{
        background:
          "linear-gradient(180deg, #0C0C0C 0%, #101114 35%, #0C0C0C 100%)",
      }}
    >
      {/* Edge fade mask on track wrapper */}
      <div
        className="w-full overflow-hidden group"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%)",
        }}
      >
        <div
          className="flex w-max items-center animate-[tech-scroll_75s_linear_infinite] group-hover:[animation-play-state:paused]"
          style={{ gap: "clamp(40px, 5vw, 84px)" }}
        >
          {track.map((item, idx) => (
            <React.Fragment key={`${item.name}-${idx}`}>
              <div
                className="inline-flex shrink-0 items-center whitespace-nowrap font-extrabold tracking-[-0.04em] leading-[1.1] text-[#D7E2EA]"
                style={{
                  fontFamily: "var(--font-archivo), 'Archivo', sans-serif",
                  fontSize: "clamp(30px, 3.6vw, 52px)",
                  gap: "0.36em",
                }}
              >
                {item.icon}
                <span>{item.name}</span>
              </div>
              <span
                aria-hidden="true"
                className="shrink-0 w-[1px] bg-white/[0.16]"
                style={{ height: "clamp(22px, 2.4vw, 34px)" }}
              />
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
