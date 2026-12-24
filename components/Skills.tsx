"use client"

import { motion } from "framer-motion"
import { SKILL_GROUPS } from "@/lib/portfolio-data"
import TechLogo from "@/components/TechLogo"
import { SectionLabel } from "@/components/ui"

const EXTRA_TOOLS = [
  "Python",
  "HTML5",
  "CSS3",
  "Material UI",
  "Shadcn UI",
  "Cursor",
  "Claude",
  "ChatGPT",
]

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-paper text-ink">
      {/* Hero dissolves into paper */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-ink via-ink/55 to-paper sm:h-60"
      />

      <div className="relative mx-auto max-w-[1320px] px-6 pb-24 pt-48 sm:pt-56 md:px-10 lg:px-12 lg:pb-32 lg:pt-64">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel index="01" tone="ink">
              Skills
            </SectionLabel>
            <h2 className="mt-6 font-sans text-[clamp(2.55rem,5.6vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.035em] text-ink">
              What I work with,
              <br />
              <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.01em] text-moss">
                and how well.
              </span>
            </h2>
          </div>
          <p className="max-w-[240px] font-mono text-[11px] leading-[1.7] text-ink/55 lg:pb-3 lg:text-right">
            Self-assessed from production work, freelance builds and side projects.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {SKILL_GROUPS.map((group, gi) => (
            <motion.article
              key={group.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: gi * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col border border-ink/[0.08] bg-cream-100 p-6 sm:p-7"
            >
              <header className="flex items-baseline justify-between gap-4">
                <h3 className="font-sans text-[22px] font-medium tracking-[-0.025em] text-ink">
                  {group.title}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">
                  0{group.skills.length} skills
                </span>
              </header>

              <div className="mt-5 h-px w-full bg-ink/10" />

              <ul className="mt-6 space-y-6">
                {group.skills.map((skill, si) => (
                  <li key={skill.name}>
                    <div className="flex items-center gap-2.5">
                      <TechLogo name={skill.logo} className="h-7 w-7 text-[10px]" />
                      <span className="text-[15px] font-medium tracking-[-0.01em] text-ink">
                        {skill.name}
                      </span>
                      <span className="ml-auto font-mono text-[11px] tabular-nums text-ink/65">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="mt-2.5 h-[3px] w-full overflow-hidden rounded-full bg-ink/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{
                          duration: 1.1,
                          delay: 0.15 + gi * 0.08 + si * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full rounded-full bg-lime-500"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] text-ink/55">
          <span className="uppercase tracking-[0.18em] text-ink/40">Also using</span>
          {EXTRA_TOOLS.map((tool, i) => (
            <span key={tool} className="flex items-center gap-3">
              {i > 0 && <span className="text-moss">✦</span>}
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
