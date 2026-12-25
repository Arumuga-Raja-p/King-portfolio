"use client"

import React from "react"
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import FadeIn from "./FadeIn"
import ContactButton from "./ContactButton"
import { USER } from "@/lib/portfolio-data"

type ExperienceFooterProps = {
  onOpenContact: () => void
}

export default function ExperienceFooter({ onOpenContact }: ExperienceFooterProps) {
  return (
    <footer
      id="contact"
      className="relative z-20 bg-transparent text-[#D7E2EA] px-5 sm:px-8 md:px-10 pt-16 sm:pt-24 pb-12 border-t border-white/10"
    >
      <div className="w-full px-1 sm:px-4 lg:px-8 xl:px-12">
        {/* Big CTA */}
        <FadeIn y={40} className="flex flex-col items-center text-center gap-8 pb-16 sm:pb-20 border-b border-white/10">
          <h2
            className="leading-[0.98] tracking-tight"
            style={{ fontSize: "clamp(2.6rem, 9.5vw, 120px)" }}
          >
            <span className="font-light text-[#D7E2EA] mr-3 sm:mr-4">Let&apos;s build</span>
            <span className="font-stylish hero-heading pr-2">something real.</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg font-light text-[#D7E2EA]/75 max-w-xl leading-relaxed">
            Available for full-stack roles, freelance web products, and high-craft interactive experiences.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <ContactButton onClick={onOpenContact} label="Contact Me" />
            <a
              href={USER.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors"
            >
              Download CV
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </FadeIn>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href={`mailto:${USER.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#D7E2EA] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              {USER.email}
            </a>
            <a
              href={`tel:${USER.phone}`}
              className="inline-flex items-center gap-1.5 hover:text-[#D7E2EA] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              {USER.phone}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              Tirunelveli, India
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={USER.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-full border border-[#D7E2EA]/25 hover:bg-[#D7E2EA]/10 hover:text-[#D7E2EA] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={USER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-full border border-[#D7E2EA]/25 hover:bg-[#D7E2EA]/10 hover:text-[#D7E2EA] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
