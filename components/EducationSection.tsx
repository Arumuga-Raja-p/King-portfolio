"use client";

import React from "react";
import { Award, FileText, GraduationCap, MapPin, Sparkles } from "lucide-react";
import FadeIn from "./FadeIn";
import { CERTIFICATIONS, EDUCATION, USER } from "@/lib/portfolio-data";
import { GlassCrystalAsset, GlassRingAsset } from "./GlassyAssets";

export default function EducationSection() {
  const [primaryEdu, ...schoolEdu] = EDUCATION;

  return (
    <section
      id="education"
      className="relative z-10 bg-transparent text-[#D7E2EA] px-5 sm:px-8 md:px-10 py-24 sm:py-32 overflow-hidden border-t border-white/10"
    >
      {/* Subtle holographic background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -right-24 w-[420px] h-[420px] rounded-full blur-[130px] opacity-20"
        style={{
          background: "radial-gradient(circle, #E61CC8 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full blur-[130px] opacity-15"
        style={{
          background: "radial-gradient(circle, #22F3D1 0%, transparent 70%)",
        }}
      />

      {/* Floating Glassy 3D Corner Assets */}
      <GlassCrystalAsset
        className="hidden md:block absolute top-14 left-[4%] lg:left-[7%] w-[115px] lg:w-[150px] z-0"
        floatDelay={0.2}
      />
      <GlassRingAsset
        className="hidden md:block absolute bottom-14 right-[4%] lg:right-[7%] w-[125px] lg:w-[165px] z-0"
        floatDelay={0.9}
      />

      <div className="relative z-10 w-full px-1 sm:px-4 lg:px-8 xl:px-12">
        <FadeIn
          y={40}
          className="mb-14 sm:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6"
        >
          <div className="text-left md:text-right md:order-2">
            <p className="text-[11px] uppercase tracking-[0.4em] text-[#BBCCD7]/60 mb-2 font-light">
              05 &nbsp;/&nbsp; Academics
            </p>
            <h2
              className="leading-[0.95] tracking-tight"
              style={{ fontSize: "clamp(2.8rem, 8.5vw, 106px)" }}
            >
              <span className="font-stylish hero-heading mr-3 sm:mr-4">
                Learning
              </span>
              <span className="font-semibold text-[#D7E2EA]">&amp; Roots</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-light text-[#BBCCD7]/65 max-w-xs md:order-1 leading-relaxed">
            Foundations in computer science, engineering discipline, and
            continuous certification.
          </p>
        </FadeIn>

        {/* Creative Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Primary Degree Card */}
          {primaryEdu && (
            <FadeIn delay={0.05} y={30} className="lg:col-span-7">
              <div className="relative h-full overflow-hidden rounded-[32px] border border-white/15 bg-white/[0.03] backdrop-blur-xl p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 hover:border-[#BBCCD7]/50">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1px]"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, #E61CC8 25%, #FFFFFF 52%, #22F3D1 80%, transparent 100%)",
                  }}
                />
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <div className="h-12 w-12 rounded-2xl border border-white/15 bg-white/[0.06] flex items-center justify-center text-[#D7E2EA]">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <span className="rounded-full border border-[#D7E2EA]/25 bg-white/[0.05] px-3.5 py-1 text-[11px] uppercase tracking-widest text-[#BBCCD7]">
                      {primaryEdu.period}
                    </span>
                  </div>

                  <p className="text-[11px] uppercase tracking-[0.25em] text-[#BBCCD7]/65 mb-2">
                    Undergraduate Degree
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#D7E2EA] leading-snug">
                    {primaryEdu.school}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base font-light text-[#BBCCD7]/85 leading-relaxed">
                    {primaryEdu.degree}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                    <MapPin className="w-3.5 h-3.5" />
                    {primaryEdu.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BBCCD7]/35 bg-white/[0.06] px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]">
                    <Sparkles className="w-3.5 h-3.5 text-[#22F3D1]" />
                    {primaryEdu.grade}
                  </span>
                </div>
              </div>
            </FadeIn>
          )}

          {/* Stacked School Milestones */}
          <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6">
            {schoolEdu.map((edu, i) => (
              <FadeIn
                key={edu.degree}
                delay={0.12 + i * 0.08}
                y={30}
                className="flex-1"
              >
                <div className="relative h-full overflow-hidden rounded-[28px] border border-white/12 bg-white/[0.025] backdrop-blur-xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:border-[#BBCCD7]/40">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] uppercase tracking-widest text-[#BBCCD7]/65">
                        {edu.period}
                      </span>
                      <span className="rounded-full border border-[#D7E2EA]/20 bg-white/[0.04] px-3 py-0.5 text-[10px] font-medium uppercase tracking-widest text-[#D7E2EA]">
                        {edu.grade}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[#D7E2EA] leading-snug">
                      {edu.school}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm font-light text-[#BBCCD7]/80">
                      {edu.degree}
                    </p>
                  </div>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#D7E2EA]/55">
                    <MapPin className="w-3 h-3" />
                    {edu.location}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Full-width Certification Banner */}
          {CERTIFICATIONS.map((cert) => (
            <FadeIn
              key={cert.name}
              delay={0.25}
              y={24}
              className="lg:col-span-12"
            >
              <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-white/[0.03] backdrop-blur-xl px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1"
                  style={{
                    background:
                      "linear-gradient(180deg, #22F3D1, #7C5CFF, #E61CC8)",
                  }}
                />
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl border border-white/15 bg-white/[0.06] flex items-center justify-center text-[#BBCCD7] shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[#BBCCD7]/60">
                      Certification
                    </p>
                    <h3 className="text-lg sm:text-xl font-semibold text-[#D7E2EA]">
                      {cert.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/65">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
                <a
                  href={USER.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D7E2EA]/35 bg-white/[0.05] px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors shrink-0"
                >
                  <FileText className="w-3.5 h-3.5" />
                  View Resume
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
