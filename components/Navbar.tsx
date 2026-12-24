"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion"
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X } from "lucide-react"
import { USER } from "@/lib/portfolio-data"
import { scrollTo } from "@/lib/use-lenis"

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
] as const

const MOBILE_LINKS = [...NAV_LINKS, { id: "contact", label: "Contact" }] as const

const SECTION_IDS = [...NAV_LINKS.map((l) => l.id), "contact"]

export default function Navbar() {
  const [active, setActive] = useState<string>("home")
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 28, mass: 0.3 })

  // Highlight the section currently in view
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const probe = window.scrollY + window.innerHeight * 0.38
      let current = SECTION_IDS[0]
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY
        if (top <= probe) current = id
      }
      // If we hit the very bottom, mark contact as active
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = "contact"
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Lock scrolling while the mobile menu is open
  useEffect(() => {
    const lenis = window.__lenis
    if (open) {
      lenis?.stop()
      document.body.style.overflow = "hidden"
    } else {
      lenis?.start()
      document.body.style.overflow = ""
    }
    return () => {
      lenis?.start()
      document.body.style.overflow = ""
    }
  }, [open])

  const go = (id: string) => {
    const wasOpen = open
    setOpen(false)
    window.__lenis?.start()
    document.body.style.overflow = ""
    window.setTimeout(() => scrollTo(`#${id}`), wasOpen ? 260 : 0)
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-ink/85 backdrop-blur-xl">
        <motion.div
          style={{ scaleX: progress }}
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-lime"
        />

        <div className="relative mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-8 lg:px-10">
          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id
              return (
                <button
                  key={link.id}
                  onClick={() => go(link.id)}
                  className={`relative py-1 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
                    isActive ? "text-cream" : "text-cream/50 hover:text-cream/90"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-lime transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              )
            })}
          </nav>

          {/* Mobile monogram */}
          <button
            onClick={() => go("home")}
            aria-label="Arumuga Raja — back to top"
            className="font-display text-2xl font-extrabold leading-none tracking-[-0.05em] text-cream lg:hidden"
          >
            AR<span className="ml-0.5 inline-block align-top text-[15px] text-lime">•</span>
          </button>

          {/* Desktop monogram */}
          <button
            onClick={() => go("home")}
            aria-label="Arumuga Raja — back to top"
            className="absolute left-1/2 hidden -translate-x-1/2 font-display text-[26px] font-extrabold leading-none tracking-[-0.05em] text-cream lg:block"
          >
            AR<span className="ml-0.5 inline-block align-top text-[17px] text-lime">•</span>
          </button>

          {/* Desktop right */}
          <div className="hidden items-center gap-8 lg:flex">
            <a
              href={USER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-cream/55 transition-colors hover:text-cream"
            >
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5 text-lime" />
            </a>
            <button
              onClick={() => go("contact")}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-cream/75 transition-colors hover:text-lime"
            >
              Contact
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full text-cream transition-colors hover:text-lime lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ink/97 px-6 pb-10 pt-24 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {MOBILE_LINKS.map((link, i) => (
                <button
                  key={link.id}
                  onClick={() => go(link.id)}
                  className="group flex items-baseline justify-between border-b border-white/10 py-5 text-left"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] text-lime">0{i + 1}</span>
                    <span className="font-display text-[2.2rem] font-extrabold uppercase leading-none tracking-[-0.03em] text-cream transition-colors group-hover:text-lime">
                      {link.label}
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-cream/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" />
                </button>
              ))}
            </nav>

            <div className="mt-10 flex flex-col gap-4">
              <a
                href={`mailto:${USER.email}`}
                className="text-lg font-medium text-cream underline decoration-lime/60 underline-offset-4"
              >
                {USER.email}
              </a>
              <div className="flex items-center gap-3">
                {[
                  { href: USER.github, label: "GitHub", icon: Github },
                  { href: USER.linkedin, label: "LinkedIn", icon: Linkedin },
                  { href: USER.social.email, label: "Email", icon: Mail },
                ].map(({ href, label, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-cream/80 transition-colors hover:border-lime hover:text-lime"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
