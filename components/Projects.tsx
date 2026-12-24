"use client"

import { useCallback, useState } from "react"
import { motion } from "framer-motion"
import clsx from "clsx"
import { ArrowLeft, ArrowRight, Eye, Github } from "lucide-react"
import { PROJECTS, type Project } from "@/lib/portfolio-data"
import { SectionLabel } from "@/components/ui"

const CARD_W = 380
const CARD_H = 540
const SPACING = 374

function ProjectMock({ variant }: { variant: number }) {
  const v = variant % 4

  if (v === 0) {
    // Dashboard / CRM
    return (
      <div className="flex h-full flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="h-2 w-24 rounded-full bg-white/20" />
          <div className="flex gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-lime/70" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
              <div className="h-1.5 w-9 rounded-full bg-white/15" />
              <div className="mt-2 h-3 w-12 rounded bg-white/30" />
              <div className={clsx("mt-2 h-1 w-8 rounded-full", i === 0 ? "bg-lime/70" : "bg-white/15")} />
            </div>
          ))}
        </div>
        <div className="flex min-h-0 flex-1 items-end gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] p-3">
          {[34, 52, 40, 66, 56, 82, 62, 92, 70, 44].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className={clsx(
                "flex-1 rounded-t-[3px]",
                i === 7 ? "bg-lime/80" : "bg-white/[0.16]"
              )}
            />
          ))}
        </div>
      </div>
    )
  }

  if (v === 1) {
    // Kanban / operations board
    return (
      <div className="flex h-full gap-2.5">
        {[0, 1].map((col) => (
          <div
            key={col}
            className="flex flex-1 flex-col gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-2.5"
          >
            <div className="flex items-center gap-2">
              <span
                className={clsx(
                  "h-1.5 w-1.5 rounded-full",
                  col === 0 ? "bg-lime/80" : "bg-white/30"
                )}
              />
              <span className="h-1.5 w-14 rounded-full bg-white/20" />
            </div>
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className="rounded-md border border-white/10 bg-[#0b0e0a] p-2.5"
              >
                <div className="h-7 w-full rounded bg-white/[0.07]" />
                <div className="mt-2 h-1.5 w-3/4 rounded-full bg-white/20" />
                <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-white/10" />
                <div className="mt-2 flex items-center justify-between">
                  <span className="h-3 w-3 rounded-full bg-white/15" />
                  {row === 0 && col === 0 ? (
                    <span className="h-1.5 w-8 rounded-full bg-lime/60" />
                  ) : (
                    <span className="h-1.5 w-6 rounded-full bg-white/10" />
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    )
  }

  if (v === 2) {
    // Marketing site preview
    return (
      <div className="flex h-full flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-lime/80" />
            <span className="h-1.5 w-12 rounded-full bg-white/25" />
          </div>
          <div className="flex gap-1.5">
            <span className="h-1.5 w-8 rounded-full bg-white/15" />
            <span className="h-1.5 w-8 rounded-full bg-white/15" />
            <span className="h-4 w-10 rounded-full bg-white/20" />
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
          <div className="h-2.5 w-4/5 rounded bg-white/30" />
          <div className="mt-2 h-2.5 w-3/5 rounded bg-white/15" />
          <div className="mt-2 h-1.5 w-2/5 rounded-full bg-white/10" />
          <div className="mt-4 flex gap-2">
            <span className="h-5 w-20 rounded-full bg-lime/80" />
            <span className="h-5 w-20 rounded-full border border-white/15" />
          </div>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-white/[0.1] to-white/[0.02]"
            >
              <div className="absolute inset-x-2 bottom-2 h-1.5 w-2/3 rounded-full bg-white/20" />
              <div className="absolute inset-x-2 bottom-4 h-1 w-1/2 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  // API / code preview
  return (
    <div className="flex h-full flex-col justify-between rounded-lg font-mono text-[11px] leading-[1.9]">
      <div>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-lime/70" />
          <span className="ml-2 h-1.5 w-24 rounded-full bg-white/10" />
        </div>
        <div className="mt-4 space-y-1.5">
          <p className="text-white/30">
            <span className="text-lime/80">POST</span> /api/bookings
          </p>
          <p className="text-white/55">
            <span className="text-white/30">{"{"}</span>
          </p>
          <p className="pl-4 text-white/70">
            <span className="text-white/35">propertyId</span>:{" "}
            <span className="text-lime/75">&quot;prp_204&quot;</span>,
          </p>
          <p className="pl-4 text-white/70">
            <span className="text-white/35">stage</span>:{" "}
            <span className="text-lime/75">&quot;site_visit&quot;</span>,
          </p>
          <p className="pl-4 text-white/70">
            <span className="text-white/35">amount</span>:{" "}
            <span className="text-lime/75">25000</span>
          </p>
          <p className="text-white/30">{"}"}</p>
        </div>
      </div>
      <div className="flex items-center justify-between rounded-md border border-lime/25 bg-lime/[0.07] px-3 py-2">
        <span className="text-lime/90">201 Created</span>
        <span className="text-white/35">42ms</span>
      </div>
    </div>
  )
}

function ProjectCard({
  project,
  index,
  active,
  compact = false,
  onActivate,
}: {
  project: Project
  index: number
  active: boolean
  compact?: boolean
  onActivate?: () => void
}) {
  const liveUrl =
    project.live && !project.live.includes("github.com") ? project.live : undefined
  const repoUrl = project.github

  return (
    <article
      onClick={onActivate}
      onKeyDown={(e) => {
        if (onActivate && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault()
          onActivate()
        }
      }}
      role={onActivate ? "button" : undefined}
      tabIndex={onActivate ? 0 : undefined}
      aria-label={onActivate ? `Focus project ${project.title}` : undefined}
      className={clsx(
        "relative flex h-full flex-col overflow-hidden rounded-[24px] border bg-[#0c0e0b] p-5 transition-[border-color,box-shadow] duration-500 sm:p-6",
        active ? "border-lime/60" : "border-white/10",
        onActivate && "cursor-pointer outline-none focus-visible:border-lime"
      )}
      style={
        active
          ? {
              boxShadow:
                "0 0 90px -28px rgba(183,243,74,0.42), 0 34px 80px -34px rgba(0,0,0,0.9)",
            }
          : { boxShadow: "0 30px 70px -36px rgba(0,0,0,0.9)" }
      }
    >
      {/* Dot-grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:radial-gradient(rgba(255,255,255,0.11)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(85%_70%_at_50%_35%,#000_20%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className={clsx(
          "pointer-events-none absolute -top-24 left-1/2 h-56 w-72 -translate-x-1/2 rounded-full blur-3xl transition-opacity duration-500",
          active ? "bg-lime/[0.14] opacity-100" : "bg-lime/[0.08] opacity-50"
        )}
      />

      <div className="relative flex items-center justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] font-display text-[11px] font-extrabold tracking-[-0.02em] text-cream">
          AR
        </span>
        <span className="flex items-start gap-1 font-display text-[34px] font-semibold leading-none tracking-[-0.04em] text-cream">
          {String(index + 1).padStart(2, "0")}
          <span className="mt-0.5 text-[15px] leading-none text-lime">✦</span>
        </span>
      </div>

      <div
        className={clsx(
          "relative mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#080a07] p-3.5",
          compact ? "h-[210px]" : "min-h-0 flex-1"
        )}
      >
        <ProjectMock variant={index} />
      </div>

      <h3 className="relative mt-5 text-[22px] font-medium leading-tight tracking-[-0.025em] text-cream sm:text-[25px]">
        {project.title}
      </h3>
      <p className="relative mt-1.5 text-[13.5px] leading-snug text-cream/55">
        {project.tagline}
      </p>

      <div className="relative mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
        <div className="flex min-w-0 items-center gap-2">
          <span className="shrink-0 rounded-full border border-white/15 px-2.5 py-1 font-mono text-[10px] text-cream/70">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="truncate rounded-full bg-white/[0.06] px-3 py-1 text-[11px] font-medium text-cream/80">
            {project.tech[0]} · {project.tech[1]}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live site`}
              onClick={(e) => e.stopPropagation()}
              className={clsx(
                "grid h-9 w-9 place-items-center rounded-full transition-colors",
                active
                  ? "text-lime hover:bg-lime/10"
                  : "text-cream/60 hover:bg-white/5 hover:text-cream"
              )}
            >
              <Eye className="h-[18px] w-[18px]" />
            </a>
          )}
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              onClick={(e) => e.stopPropagation()}
              className="grid h-9 w-9 place-items-center rounded-full text-cream/60 transition-colors hover:bg-white/5 hover:text-cream"
            >
              <Github className="h-[17px] w-[17px]" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [active, setActive] = useState(0)
  const count = PROJECTS.length

  const step = useCallback(
    (dir: 1 | -1) => {
      setActive((prev) => (prev + dir + count) % count)
    },
    [count]
  )

  const goTo = useCallback(
    (i: number) => {
      setActive(((i % count) + count) % count)
    },
    [count]
  )

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-ink py-24 text-cream lg:py-32"
    >
      {/* Soft lime glow behind the deck */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[64%] h-[520px] w-[860px] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.09] blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
        <SectionLabel index="02" tone="dark">
          Selected Work
        </SectionLabel>
        <h2 className="mt-6 font-sans text-[clamp(2.6rem,6vw,4.7rem)] font-medium leading-[0.98] tracking-[-0.04em] text-cream">
          Builds that ship,
          <br />
          <span className="text-lime">in production.</span>
        </h2>
      </div>

      {/* Desktop 3D deck */}
      <div
        className="relative mt-8 hidden h-[600px] overflow-hidden lg:block"
        style={{ perspective: "1700px" }}
        aria-live="polite"
      >
        {PROJECTS.map((project, i) => {
          // Circular deck: the active card sits in the middle, the next one to
          // its right, the previous one to its left, and the remaining card
          // folds out on the far left. Every card stays visible exactly once.
          const d = (i - active + count) % count
          const offset =
            d === 0 ? 0 : d === 1 ? 1 : d === count - 1 ? -1 : d === 2 ? -2 : 2
          const abs = Math.abs(offset)
          const far = Math.max(0, abs - 1)
          return (
            <motion.div
              key={project.id}
              initial={false}
              animate={{
                x: offset * SPACING,
                y: offset === 0 ? -14 : 28 + far * 16,
                scale: offset === 0 ? 1 : Math.max(0.68, 0.86 - far * 0.07),
                rotateY: offset === 0 ? 0 : offset > 0 ? -20 : 20,
                opacity: abs === 2 ? 0.32 : 1,
                zIndex: 10 - abs,
              }}
              transition={{ type: "spring", stiffness: 180, damping: 26, mass: 0.9 }}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: CARD_W,
                height: CARD_H,
                marginLeft: -CARD_W / 2,
                marginTop: -CARD_H / 2,
                transformStyle: "preserve-3d",
              }}
              onClick={() => goTo(i)}
              aria-hidden={abs > 1}
            >
              <ProjectCard
                project={project}
                index={i}
                active={offset === 0}
                onActivate={offset === 0 ? undefined : () => goTo(i)}
              />
            </motion.div>
          )
        })}
      </div>

      {/* Desktop controls */}
      <div className="relative mx-auto mt-3 hidden max-w-[1320px] items-center justify-between px-6 md:px-10 lg:flex lg:px-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/45">
          Selected work{" "}
          <span className="text-cream">
            / {String(active + 1).padStart(2, "0")}
          </span>{" "}
          — {String(count).padStart(2, "0")}
        </p>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                onClick={() => goTo(i)}
                aria-label={`Show project ${p.title}`}
                aria-current={i === active}
                className={clsx(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === active
                    ? "w-8 bg-lime"
                    : "w-4 bg-white/20 hover:bg-white/40"
                )}
              />
            ))}
          </div>
          <div className="ml-4 flex items-center gap-2.5">
            <button
              onClick={() => step(-1)}
              aria-label="Previous project"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-cream/80 transition-colors hover:border-lime hover:text-lime"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => step(1)}
              aria-label="Next project"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-cream/80 transition-colors hover:border-lime hover:text-lime"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / tablet stack */}
      <div className="relative mx-auto mt-12 flex max-w-[680px] flex-col gap-5 px-6 sm:px-8 lg:hidden">
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectCard project={project} index={i} active={i === 0} compact />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
