"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

export const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function Reveal({
  children,
  delay = 0,
  y = 26,
  className,
  once = true,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  once?: boolean
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-70px" }}
      transition={{ duration: 0.7, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  )
}

export function SectionLabel({
  index,
  children,
  tone = "dark",
}: {
  index: string
  children: ReactNode
  tone?: "dark" | "light" | "ink"
}) {
  const color =
    tone === "light"
      ? "text-cream/55"
      : tone === "ink"
        ? "text-ink/70"
        : "text-ink/60"
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] sm:text-[11px] ${color}`}
    >
      <span>{index}</span>
      <span className="h-px w-5 bg-current opacity-40" />
      <span>{children}</span>
    </p>
  )
}
