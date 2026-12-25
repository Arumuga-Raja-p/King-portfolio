"use client"

import React from "react"
import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react"
import FadeIn from "./FadeIn"
import { EXPERIENCE } from "@/lib/portfolio-data"
import { GlassCodeAsset, GlassCursorAsset } from "./GlassyAssets"

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative z-10 bg-transparent text-[#D7E2EA] px-5 sm:px-8 md:px-10 pt-24 sm:pt-32 pb-32 sm:pb-40 overflow-hidden"
    >
      {/* Subtle iridescent ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-24 w-[420px] h-[420px] rounded-full blur-[130px] opacity-20"
        style={{ background: "radial-gradient(circle, #7C5CFF 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -right-24 w-[420px] h-[420px] rounded-full blur-[130px] opacity-15"
        style={{ background: "radial-gradient(circle, #22F3D1 0%, transparent 70%)" }}
      />

      {/* Floating Glassy 3D Corner Assets — kept cleanly in foreground corners */}
      <GlassCursorAsset
        className="hidden md:block absolute top-12 right-[4%] lg:right-[6%] w-[115px] lg:w-[145px] z-20"
        floatDelay={0}
      />
      <GlassCodeAsset
        className="hidden md:block absolute bottom-6 left-[3%] lg:left-[5%] w-[125px] lg:w-[155px] z-20"
        floatDelay={0.7}
      />

      <div className="relative z-10 w-full px-1 sm:px-4 lg:px-8 xl:px-12">
        <FadeIn y={40} className="mb-14 sm:mb-20 text-left">
          <p className="text-[11px] uppercase tracking-[0.4em] text-[#BBCCD7]/60 mb-3 font-light">
            04 &nbsp;/&nbsp; Career Journey
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-8">
            <h2
              className="leading-[0.92] tracking-tight"
              style={{ fontSize: "clamp(2.8rem, 8.8vw, 108px)" }}
            >
              <span className="block font-light text-[#D7E2EA]">Where I&apos;ve</span>
              <span className="block font-stylish hero-heading pr-3">worked</span>
            </h2>
            <div className="hidden sm:block flex-1 h-[1px] bg-gradient-to-r from-[#22F3D1]/60 via-[#7C5CFF]/40 to-transparent mb-4" />
          </div>
        </FadeIn>

        {/* Creative Glowing Vertical Timeline */}
        <div className="relative pl-9 sm:pl-14">
          {/* Vertical iridescent rail — centered mathematically with orbs */}
          <div
            aria-hidden="true"
            className="absolute left-[9px] sm:left-[17px] top-8 bottom-6 w-[2px] rounded-full"
            style={{
              background:
                "linear-gradient(180deg, #22F3D1 0%, #7C5CFF 58%, rgba(230,28,200,0.45) 85%, transparent 100%)",
            }}
          />

          <div className="flex flex-col gap-8 sm:gap-12">
            {EXPERIENCE.map((exp, idx) => {
              const isCurrent = exp.period.toLowerCase().includes("present")
              return (
                <FadeIn key={exp.company} delay={idx * 0.12} y={32} className="relative">
                  {/* Timeline glowing node — dead center on vertical rail */}
                  <div
                    className="absolute -left-[36px] sm:-left-[48px] top-8 h-5 w-5 rounded-full flex items-center justify-center bg-[#0C0C0C] border-2 z-10"
                    style={{
                      borderColor: idx === 0 ? "#22F3D1" : "#7C5CFF",
                      boxShadow:
                        idx === 0
                          ? "0 0 18px rgba(34,243,209,0.65)"
                          : "0 0 16px rgba(124,92,255,0.55)",
                    }}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${isCurrent ? "animate-pulse" : ""}`}
                      style={{ background: idx === 0 ? "#22F3D1" : "#BBCCD7" }}
                    />
                  </div>

                  {/* Frosted Obsidian Glass Card */}
                  <div className="group relative overflow-hidden rounded-[28px] sm:rounded-[36px] border border-white/12 bg-white/[0.025] backdrop-blur-xl p-6 sm:p-8 md:p-9 transition-all duration-300 hover:border-[#BBCCD7]/45 hover:bg-white/[0.04]">
                    {/* Subtle holographic top edge sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-65"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent 0%, #22F3D1 30%, #FFFFFF 50%, #E61CC8 75%, transparent 100%)",
                      }}
                    />

                    {/* Watermark index */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-6 top-4 font-black text-white/[0.04] leading-none select-none"
                      style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)" }}
                    >
                      0{idx + 1}
                    </span>

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/20 bg-white/[0.05] px-3 py-1 text-[11px] uppercase tracking-widest text-[#BBCCD7]">
                          <Calendar className="w-3 h-3" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#D7E2EA]/55">
                          <MapPin className="w-3 h-3" />
                          {exp.location}
                        </span>
                        {isCurrent && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Current Role
                          </span>
                        )}
                      </div>

                      <div className="flex items-start gap-3 mb-2">
                        <div className="mt-1 h-9 w-9 rounded-xl border border-white/15 bg-white/[0.05] flex items-center justify-center shrink-0 text-[#BBCCD7]">
                          <Briefcase className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-[#D7E2EA]">
                            {exp.company}
                          </h3>
                          <p className="text-sm sm:text-base font-medium text-[#BBCCD7]/90">
                            {exp.role}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-sm sm:text-base font-light text-[#D7E2EA]/75 leading-relaxed max-w-5xl">
                        {exp.description}
                      </p>

                      {/* Key Responsibilities */}
                      <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 list-none">
                        {exp.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs sm:text-sm font-light text-[#D7E2EA]/80"
                          >
                            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#BBCCD7]/80" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Stack */}
                      <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-[#D7E2EA]/20 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-wider text-[#D7E2EA]/85 transition-colors group-hover:border-[#BBCCD7]/40"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
