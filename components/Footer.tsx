"use client"

import { ArrowUp, ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react"
import { USER } from "@/lib/portfolio-data"
import { scrollTo } from "@/lib/use-lenis"

const SOCIALS = [
  { label: "LinkedIn", href: USER.linkedin, icon: Linkedin, external: true },
  { label: "GitHub", href: USER.github, icon: Github, external: true },
  { label: "Email", href: USER.social.email, icon: Mail, external: false },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-lime text-ink">
      <div className="relative mx-auto max-w-[1320px] px-6 pb-8 md:px-10 lg:px-12">
        <div className="border-t border-ink/25 py-8 lg:py-9">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            {/* Brand */}
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => scrollTo(0, { duration: 1.3 })}
                aria-label="Arumuga Raja — back to top"
                className="font-display text-[26px] font-extrabold leading-none tracking-[-0.05em] text-ink"
              >
                AR<span className="align-super text-[13px] font-bold">®</span>
              </button>
              <span className="h-9 w-px bg-ink/25" aria-hidden="true" />
              <p className="font-mono text-[10px] uppercase leading-[1.7] tracking-[0.18em] text-ink/80">
                Full-Stack Developer
                <br />
                &amp; Creative Engineer
              </p>
            </div>

            {/* Links */}
            <nav aria-label="Social" className="flex flex-wrap items-center gap-x-7 gap-y-4">
              {SOCIALS.map(({ label, href, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group inline-flex items-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-ink transition-opacity hover:opacity-70"
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                  {label}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
              <a
                href={USER.resume}
                download="Arumuga-Raja-P-Resume.pdf"
                className="group inline-flex items-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-ink transition-opacity hover:opacity-70"
              >
                <Download className="h-[18px] w-[18px]" strokeWidth={1.9} />
                CV
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </nav>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-ink/15 pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70">
            <span>© 2026 Arumuga Raja P.</span>
            <button
              type="button"
              onClick={() => scrollTo(0, { duration: 1.3 })}
              className="group inline-flex items-center gap-2 uppercase tracking-[0.18em] text-ink/80 transition-colors hover:text-ink"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
