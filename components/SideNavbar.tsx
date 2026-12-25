"use client"

import React, { useEffect, useState } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import {
  Briefcase,
  FileText,
  FolderKanban,
  GraduationCap,
  Home,
  Layers,
  Mail,
  User,
} from "lucide-react"
import { USER } from "@/lib/portfolio-data"

type NavItem = {
  id: string
  index: string
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

const NAV_ITEMS: NavItem[] = [
  { id: "top", index: "00", label: "Home", href: "#top", icon: Home },
  { id: "about", index: "01", label: "About", href: "#about", icon: User },
  { id: "services", index: "02", label: "Services", href: "#services", icon: Layers },
  { id: "projects", index: "03", label: "Projects", href: "#projects", icon: FolderKanban },
  { id: "experience", index: "04", label: "Experience", href: "#experience", icon: Briefcase },
  { id: "education", index: "05", label: "Education", href: "#education", icon: GraduationCap },
  { id: "contact", index: "06", label: "Contact", href: "#contact", icon: Mail },
]

type SideNavbarProps = {
  onOpenContact: () => void
}

export default function SideNavbar({ onOpenContact }: SideNavbarProps) {
  const [activeId, setActiveId] = useState("top")
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  })

  // Live Scroll-Spy tracking active section
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[]
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: "-35% 0px -35% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  const scrollToSection = (href: string, id: string) => {
    setActiveId(id)
    const el = document.querySelector(href)
    if (!el) return
    if (window.__lenis) {
      window.__lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.2 })
    } else {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <>
      {/* DESKTOP / LAPTOP — Creative Floating Left-Side Rail (perfectly centered top-to-bottom) */}
      <div className="pointer-events-none fixed left-3 lg:left-5 inset-y-0 z-[70] hidden lg:flex items-center">
      <motion.nav
        aria-label="Primary side navigation"
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className="pointer-events-auto flex flex-col items-center gap-3"
      >
        {/* Top Monogram Orb */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection("#top", "top")
          }}
          className="relative h-11 w-11 rounded-full border border-white/15 bg-[#0C0C0C]/80 backdrop-blur-xl flex items-center justify-center text-xs font-bold tracking-tight text-[#D7E2EA] shadow-[0_8px_30px_rgba(0,0,0,0.65)] hover:border-[#BBCCD7]/55 transition-colors"
          aria-label="Back to top"
        >
          AR
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 absolute top-1.5 right-1.5 animate-pulse" />
        </a>

        {/* Glass Vertical Rail Capsule */}
        <div className="relative flex flex-col items-center gap-1 rounded-full border border-white/15 bg-[#0C0C0C]/78 backdrop-blur-2xl px-1.5 py-2.5 shadow-[0_14px_45px_rgba(0,0,0,0.75)]">
          {/* Live vertical scroll progress thread on left edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-[7px] top-4 bottom-4 w-[2px] rounded-full bg-white/10 overflow-hidden"
          >
            <motion.div
              className="w-full h-full origin-top rounded-full"
              style={{
                scaleY: smoothProgress,
                background:
                  "linear-gradient(180deg, #22F3D1 0%, #BBCCD7 50%, #E61CC8 100%)",
              }}
            />
          </div>

          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = activeId === item.id
            const isHovered = hoveredId === item.id

            return (
              <div
                key={item.id}
                className="relative flex items-center"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.href, item.id)
                  }}
                  aria-label={item.label}
                  className={`relative z-10 h-9 w-9 rounded-full flex items-center justify-center transition-colors duration-200 ${
                    isActive
                      ? "text-[#0C0C0C]"
                      : "text-[#D7E2EA]/65 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="side-nav-active"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#D7E2EA] shadow-[0_0_20px_rgba(215,226,234,0.45)]"
                    />
                  )}
                  <Icon className="relative z-10 w-[17px] h-[17px]" />
                </a>

                {/* Slide-out floating glass label tooltip */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isHovered ? 1 : 0,
                    x: isHovered ? 0 : -8,
                    scale: isHovered ? 1 : 0.94,
                  }}
                  transition={{ duration: 0.18 }}
                  className="pointer-events-none absolute left-12 flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-[#0C0C0C]/92 backdrop-blur-xl px-3.5 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.75)]"
                >
                  <span className="font-mono text-[10px] text-[#BBCCD7]/60">
                    {item.index}
                  </span>
                  <span className="text-xs font-medium tracking-wide text-[#D7E2EA]">
                    {item.label}
                  </span>
                </motion.div>
              </div>
            )
          })}
        </div>

        {/* Bottom quick actions: Resume + Contact */}
        <div className="flex flex-col items-center gap-2">
          <a
            href={USER.resume}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open resume PDF"
            title="Resume PDF"
            className="h-9 w-9 rounded-full border border-white/15 bg-[#0C0C0C]/80 backdrop-blur-xl flex items-center justify-center text-[#D7E2EA]/75 hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors shadow-[0_8px_24px_rgba(0,0,0,0.65)]"
          >
            <FileText className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            aria-label="Open contact dialog"
            title="Let's Talk"
            className="h-9 w-9 rounded-full border border-[#BBCCD7]/40 flex items-center justify-center text-white transition-transform hover:scale-105 shadow-[0_6px_22px_rgba(182,0,168,0.3)]"
            style={{
              background:
                "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
            }}
          >
            <Mail className="w-4 h-4" />
          </button>
        </div>
      </motion.nav>
      </div>

      {/* MOBILE / TABLET — Compact Bottom Floating Glass Dock */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[70] flex lg:hidden items-center gap-1 rounded-full border border-white/15 bg-[#0C0C0C]/88 backdrop-blur-2xl px-2 py-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.85)] max-w-[94vw]"
      >
        {NAV_ITEMS.filter((i) => i.id !== "experience" && i.id !== "education").map((item) => {
          const Icon = item.icon
          const isActive = activeId === item.id
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                e.preventDefault()
                scrollToSection(item.href, item.id)
              }}
              aria-label={item.label}
              className={`relative h-10 w-10 rounded-full flex items-center justify-center transition-colors ${
                isActive ? "text-[#0C0C0C]" : "text-[#D7E2EA]/70"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-nav-active"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-[#D7E2EA]"
                />
              )}
              <Icon className="relative z-10 w-4 h-4" />
            </a>
          )
        })}
      </nav>
    </>
  )
}
