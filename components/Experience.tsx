"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Download, Eye, Plus } from "lucide-react"
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, USER } from "@/lib/portfolio-data"
import { SectionLabel } from "@/components/ui"

type TimelineItem = {
  period: string
  title: string
  org: string
  description?: string
  bullets: string[]
  tags: string[]
}

const TIMELINE: TimelineItem[] = [
  ...EXPERIENCE.map((exp, i) => ({
    period: i === 0 ? "Oct 2025 — Present" : "Jul 2024 — Aug 2024",
    title:
      i === 0
        ? "Associate Software Engineer · Full-Stack"
        : exp.role,
    org: `${exp.company} · ${exp.location}`,
    description: exp.description,
    bullets: exp.responsibilities,
    tags: exp.tech,
  })),
  ...EDUCATION.slice(0, 1).map((edu) => ({
    period: "2021 — 2025",
    title: edu.degree.replace("Bachelor of Engineering - ", "B.E. "),
    org: `${edu.school} · ${edu.location}`,
    description: edu.grade,
    bullets: [],
    tags: [],
  })),
  ...CERTIFICATIONS.map((cert) => ({
    period: "Certification",
    title: cert.name,
    org: cert.issuer,
    description: "NPTEL Online Certification Course",
    bullets: [],
    tags: [],
  })),
]

export default function Experience() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="experience" className="relative overflow-hidden bg-ink pb-24 pt-24 text-cream lg:pb-32 lg:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-10 h-[420px] w-[420px] rounded-full bg-lime/[0.06] blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
        <SectionLabel index="04" tone="dark">
          Experience
        </SectionLabel>
        <h2 className="mt-6 font-sans text-[clamp(2.55rem,5.8vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.035em] text-cream">
          Where I&apos;ve
          <br />
          <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.01em] text-lime">
            made an impact.
          </span>
        </h2>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.82fr_1.35fr] lg:gap-16">
          {/* Left sticky column */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="max-w-[360px] text-[16.5px] leading-[1.7] text-cream/60">
              From front-end intern to shipping a production wellness &amp;
              e-commerce platform — learning fast and owning the details along
              the way.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={USER.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-lime px-6 py-3.5 text-[15px] font-medium tracking-[-0.01em] text-ink transition-colors hover:bg-lime-300"
              >
                <Eye className="h-[18px] w-[18px]" strokeWidth={2} />
                Preview CV
              </a>
              <a
                href={USER.resume}
                download="Arumuga-Raja-P-Resume.pdf"
                className="inline-flex items-center gap-2.5 rounded-full border border-cream/20 px-5 py-3.5 text-[15px] font-medium tracking-[-0.01em] text-cream transition-colors hover:border-lime hover:text-lime"
              >
                <Download className="h-[17px] w-[17px]" strokeWidth={2} />
                Download
                <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-cream/75">
                  PDF
                </span>
              </a>
            </div>

            <div className="mt-10 hidden border-t border-white/10 pt-6 lg:block">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/40">
                Based in
              </p>
              <p className="mt-2 text-sm text-cream/70">{USER.location}</p>
              <p className="mt-1 font-mono text-[11px] text-cream/40">
                Open to on-site · hybrid · remote
              </p>
            </div>
          </div>

          {/* Accordion */}
          <div className="border-t border-white/10">
            {TIMELINE.map((item, i) => {
              const isOpen = open === i
              return (
                <div key={`${item.title}-${i}`} className="border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-5 gap-y-2 py-6 text-left lg:grid-cols-[170px_1fr_auto] lg:gap-x-6 lg:py-7"
                  >
                    <span className="col-span-2 font-mono text-[11px] tracking-[0.02em] text-cream/45 lg:col-span-1 lg:col-start-1">
                      {item.period}
                    </span>

                    <span className="min-w-0 lg:col-start-2">
                      <span className="block text-[20px] font-medium leading-snug tracking-[-0.022em] text-cream transition-colors duration-300 group-hover:text-lime sm:text-[24px]">
                        {item.title}
                      </span>
                      <span className="mt-1.5 block text-[13.5px] leading-snug text-cream/50">
                        {item.org}
                      </span>
                    </span>

                    <span
                      className={`col-start-2 row-start-2 grid h-11 w-11 shrink-0 place-items-center justify-self-end rounded-full border transition-colors duration-300 lg:col-start-3 lg:row-start-1 ${
                        isOpen
                          ? "border-lime text-lime"
                          : "border-white/15 text-cream/70 group-hover:border-lime/70 group-hover:text-lime"
                      }`}
                    >
                      <Plus
                        className={`h-5 w-5 transition-transform duration-300 ${
                          isOpen ? "rotate-45" : "rotate-0"
                        }`}
                        strokeWidth={1.8}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 lg:pl-[194px] lg:pr-12">
                          {item.description && (
                            <p className="max-w-[640px] text-[15px] leading-[1.75] text-cream/65">
                              {item.description}
                            </p>
                          )}

                          {item.bullets.length > 0 && (
                            <ul className="mt-5 space-y-3">
                              {item.bullets.map((b) => (
                                <li
                                  key={b}
                                  className="flex max-w-[660px] gap-3 text-[14.5px] leading-[1.7] text-cream/80"
                                >
                                  <span className="mt-[10px] h-px w-3 shrink-0 bg-lime" />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {item.tags.length > 0 && (
                            <div className="mt-6 flex flex-wrap gap-1.5">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="border border-white/15 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10.5px] text-cream/70"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
