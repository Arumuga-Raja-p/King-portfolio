"use client"

import React from "react"

type TechItem = {
  name: string
  src: string
  invertOnDark?: boolean
}

const STACK: TechItem[] = [
  {
    name: "Next.js",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
  },
  {
    name: "React",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  },
  {
    name: "TypeScript",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  },
  {
    name: "JavaScript",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  },
  {
    name: "Tailwind CSS",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "Node.js",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Express.js",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
    invertOnDark: true,
  },
  {
    name: "PostgreSQL",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "Supabase",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg",
  },
  {
    name: "Prisma",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg",
    invertOnDark: true,
  },
  {
    name: "Docker",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
  },
  {
    name: "MongoDB",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "Redux",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg",
  },
  {
    name: "Razorpay",
    src: "https://cdn.simpleicons.org/razorpay/3395FF",
  },
  {
    name: "Sanity",
    src: "https://cdn.simpleicons.org/sanity/F03E2F",
  },
  {
    name: "Directus",
    src: "https://cdn.simpleicons.org/directus/6644FF",
  },
  {
    name: "Material UI",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/materialui/materialui-original.svg",
  },
  {
    name: "Git",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  },
]

export default function TechStackMarquee() {
  const track = [...STACK, ...STACK]

  return (
    <section
      aria-label="Tech stack"
      className="relative z-10 w-full overflow-hidden pt-7 pb-11 sm:pt-8 sm:pb-12 bg-transparent"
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
                <img
                  src={item.src}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className={`h-[1.04em] w-[1.04em] shrink-0 object-contain ${
                    item.invertOnDark ? "invert brightness-110" : ""
                  }`}
                />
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
