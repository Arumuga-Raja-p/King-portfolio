"use client"

import { TECH_STACK } from "@/lib/portfolio-data"

function MarqueeRow() {
  return (
    <div className="flex shrink-0 items-center">
      {TECH_STACK.map((tech) => (
        <span key={tech} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap px-5 text-xl font-medium tracking-[-0.02em] text-cream/45 transition-colors duration-300 hover:text-cream/80 sm:px-7 sm:text-2xl">
            {tech}
          </span>
          <span className="select-none text-sm text-lime/70" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  )
}

export default function TechMarquee() {
  return (
    <div className="marquee-wrap marquee-mask relative w-full overflow-hidden">
      <div className="animate-marquee flex w-max py-2">
        <MarqueeRow />
        <div aria-hidden="true" className="flex shrink-0">
          <MarqueeRow />
        </div>
      </div>
    </div>
  )
}
