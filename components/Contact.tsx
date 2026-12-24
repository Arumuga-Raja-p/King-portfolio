"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Check, Copy } from "lucide-react"
import { USER } from "@/lib/portfolio-data"
import { SectionLabel } from "@/components/ui"

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(USER.email)
    } catch {
      const ta = document.createElement("textarea")
      ta.value = USER.email
      ta.style.position = "fixed"
      ta.style.opacity = "0"
      document.body.appendChild(ta)
      ta.select()
      try {
        document.execCommand("copy")
      } catch {
        /* noop */
      }
      document.body.removeChild(ta)
    }
    setCopied(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-lime text-ink">
      {/* Experience dissolves into lime */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-ink via-ink/55 to-lime sm:h-56"
      />

      {/* Thin decorative rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[12%] top-[26%] h-[760px] w-[760px] rounded-full border border-ink/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[4%] top-[34%] h-[560px] w-[560px] rounded-full border border-ink/10"
      />

      <div className="relative mx-auto max-w-[1320px] px-6 pb-16 pt-48 sm:pt-56 md:px-10 lg:px-12 lg:pb-20 lg:pt-64">
        <SectionLabel index="05" tone="ink">
          Start a Conversation
        </SectionLabel>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.45fr_0.85fr] lg:items-end lg:gap-12">
          <h2 className="font-sans text-[clamp(2.6rem,6.4vw,5.25rem)] font-medium leading-[0.95] tracking-[-0.045em] text-ink">
            Let&apos;s build something
            <br />
            <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.015em] text-ink">
              worth shipping.
            </span>
          </h2>

          <div className="lg:pb-2">
            <p className="max-w-[440px] text-[16.5px] leading-[1.7] text-ink/80">
              I&apos;m open to full-stack and frontend roles — on-site, hybrid or
              remote — as well as freelance product work. Based in Tirunelveli,
              Tamil Nadu, India (IST). I usually reply within a day.
            </p>

            <a
              href={`mailto:${USER.email}`}
              className="group mt-9 flex items-center justify-between gap-4 border-b-2 border-ink pb-4 text-[clamp(1.2rem,2.3vw,1.7rem)] font-medium tracking-[-0.025em] text-ink transition-opacity hover:opacity-75"
            >
              <span className="min-w-0 truncate">{USER.email}</span>
              <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="mt-4 inline-flex items-center gap-2.5 font-mono text-[11.5px] tracking-[0.04em] text-ink/75 transition-colors hover:text-ink"
              aria-live="polite"
            >
              {copied ? (
                <Check className="h-4 w-4" strokeWidth={2} />
              ) : (
                <Copy className="h-4 w-4" strokeWidth={1.8} />
              )}
              {copied ? "Copied to clipboard" : "Copy email address"}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
