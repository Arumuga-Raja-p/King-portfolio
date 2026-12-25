"use client"

import React, { useEffect, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "lenis"
import HeroSection from "./HeroSection"
import TechStackMarquee from "./TechStackMarquee"
import MarqueeSection from "./MarqueeSection"
import AboutSection from "./AboutSection"
import ServicesSection from "./ServicesSection"
import ProjectsSection from "./ProjectsSection"
import ExperienceSection from "./ExperienceSection"
import EducationSection from "./EducationSection"
import ExperienceFooter from "./ExperienceFooter"
import ContactModal from "./ContactModal"
import GyroscopeCursor from "./GyroscopeCursor"
import GlowCursor from "./GlowCursor"
import SideNavbar from "./SideNavbar"
import { notifyLenisChange } from "@/lib/use-lenis"

gsap.registerPlugin(ScrollTrigger)

export default function ClientApp() {
  const [contactOpen, setContactOpen] = useState(false)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    window.__lenis = lenis
    notifyLenisChange()

    lenis.on("scroll", ScrollTrigger.update)

    const update = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!target) return
      const href = target.getAttribute("href")
      if (!href || href === "#") return
      const el = document.querySelector(href)
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.2 })
    }

    document.addEventListener("click", handleAnchorClick)

    return () => {
      document.removeEventListener("click", handleAnchorClick)
      gsap.ticker.remove(update)
      lenis.destroy()
      window.__lenis = null
      notifyLenisChange()
    }
  }, [])

  return (
    <main className="bg-[#0C0C0C] min-h-screen w-full" style={{ overflowX: "clip" }}>
      <GyroscopeCursor />
      <div className="pointer-events-none fixed inset-0 z-0">
        <GlowCursor
          color="#B600A8"
          secondaryColor="#BE4C00"
          intensity={1.3}
          trailWidth={3}
          linger={1.4}
          glow={1.2}
          clickBurst
          theme="dark"
        />
      </div>
      <SideNavbar onOpenContact={() => setContactOpen(true)} />
      <HeroSection onOpenContact={() => setContactOpen(true)} />
      <TechStackMarquee />
      <MarqueeSection />
      <AboutSection onOpenContact={() => setContactOpen(true)} />
      <ServicesSection />
      <ProjectsSection onOpenContact={() => setContactOpen(true)} />
      <ExperienceSection />
      <EducationSection />
      <ExperienceFooter onOpenContact={() => setContactOpen(true)} />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </main>
  )
}
