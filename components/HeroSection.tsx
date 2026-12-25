"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import FadeIn from "./FadeIn";
import Magnet from "./Magnet";
import ContactButton from "./ContactButton";
import TechStackMarquee from "./TechStackMarquee";

type HeroSectionProps = {
  onOpenContact: () => void;
};

function HeroCrownAsset() {
  return (
    <svg
      viewBox="0 0 220 180"
      className="w-full h-auto drop-shadow-[0_20px_42px_rgba(182,0,168,0.48)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hc-rim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E628D8" />
          <stop offset="28%" stopColor="#FFFFFF" />
          <stop offset="56%" stopColor="#8B32E0" />
          <stop offset="82%" stopColor="#B600A8" />
          <stop offset="100%" stopColor="#E05C0A" />
        </linearGradient>
        <linearGradient id="hc-back" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2A0C36" />
          <stop offset="50%" stopColor="#140920" />
          <stop offset="100%" stopColor="#351409" />
        </linearGradient>
        <linearGradient id="hc-body" x1="12%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stopColor="#3B154A" stopOpacity="0.96" />
          <stop offset="48%" stopColor="#150C24" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#4A1D0D" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id="hc-band" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B600A8" />
          <stop offset="30%" stopColor="#5D1B9E" />
          <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="72%" stopColor="#7621B0" />
          <stop offset="100%" stopColor="#BE4C00" />
        </linearGradient>
        <linearGradient id="hc-facet-l" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#B600A8" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id="hc-facet-r" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#BE4C00" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#7621B0" stopOpacity="0.05" />
        </linearGradient>
        <radialGradient id="hc-gem-m" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="40%" stopColor="#E628D8" />
          <stop offset="100%" stopColor="#4D0247" />
        </radialGradient>
        <radialGradient id="hc-gem-v" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="40%" stopColor="#9B52FF" />
          <stop offset="100%" stopColor="#280A52" />
        </radialGradient>
        <radialGradient id="hc-gem-o" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFF5E6" />
          <stop offset="45%" stopColor="#FF7A26" />
          <stop offset="100%" stopColor="#5C1C00" />
        </radialGradient>
      </defs>

      <g transform="rotate(8 110 92)">
        {/* Back interior rim & rear spires for true 3D depth */}
        <path
          d="M42 126 C40 94, 52 68, 66 56 C76 74, 92 84, 110 84 C128 84, 144 74, 154 56 C168 68, 180 94, 178 126 Z"
          fill="url(#hc-back)"
          stroke="url(#hc-rim)"
          strokeOpacity="0.45"
          strokeWidth="2.5"
        />
        <ellipse cx="110" cy="128" rx="70" ry="16" fill="#0B0612" opacity="0.85" />

        {/* Rear secondary peaks */}
        <path
          d="M52 124 L60 52 L92 92 Z"
          fill="url(#hc-back)"
          stroke="url(#hc-rim)"
          strokeWidth="2.2"
          strokeOpacity="0.55"
          strokeLinejoin="round"
        />
        <path
          d="M168 124 L160 52 L128 92 Z"
          fill="url(#hc-back)"
          stroke="url(#hc-rim)"
          strokeWidth="2.2"
          strokeOpacity="0.55"
          strokeLinejoin="round"
        />

        {/* Front sculpted 5-point royal obsidian glass shell */}
        <path
          d="M36 130 C30 100, 25 76, 22 58 C42 74, 56 84, 68 88 C78 68, 92 48, 110 26 C128 48, 142 68, 152 88 C164 84, 178 74, 198 58 C195 76, 190 100, 184 130 C162 142, 136 147, 110 147 C84 147, 58 142, 36 130 Z"
          fill="url(#hc-body)"
          stroke="url(#hc-rim)"
          strokeWidth="4.2"
          strokeLinejoin="round"
        />

        {/* Sculpted faceted bevel planes on center spire */}
        <path d="M110 26 L68 88 L110 132 Z" fill="url(#hc-facet-l)" />
        <path d="M110 26 L152 88 L110 132 Z" fill="url(#hc-facet-r)" />
        <line x1="110" y1="26" x2="110" y2="132" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.6" />

        {/* Subtle sheen ribs on outer left & right spires */}
        <path d="M22 58 C38 80, 50 104, 56 128" fill="none" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.45" />
        <path d="M198 58 C182 80, 170 104, 164 128" fill="none" stroke="#FFD6B8" strokeWidth="1.4" opacity="0.4" />

        {/* Lower 3D curved beveled crown band */}
        <path
          d="M35 126 C58 139, 84 144, 110 144 C136 144, 162 139, 185 126 L181 146 C158 159, 134 164, 110 164 C86 164, 62 159, 39 146 Z"
          fill="url(#hc-body)"
          stroke="url(#hc-band)"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Crisp upper rim glint along band */}
        <path
          d="M42 128 C64 139, 86 143, 110 143 C134 143, 156 139, 178 128"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.72"
        />

        {/* Embedded holographic crown band jewels */}
        <circle cx="110" cy="153" r="6.2" fill="url(#hc-gem-m)" stroke="#FFFFFF" strokeWidth="1.3" />
        <circle cx="76" cy="149" r="4.6" fill="url(#hc-gem-v)" stroke="#E6D8FF" strokeWidth="1" />
        <circle cx="144" cy="149" r="4.6" fill="url(#hc-gem-o)" stroke="#FFE4CC" strokeWidth="1" />
        <circle cx="52" cy="142" r="3.1" fill="#FFFFFF" opacity="0.75" />
        <circle cx="168" cy="142" r="3.1" fill="#FFE0C2" opacity="0.75" />

        {/* Center diamond crest floating on spire */}
        <polygon
          points="110,72 119,88 110,104 101,88"
          fill="url(#hc-gem-m)"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Crown peak pearls / glowing chrome orbs */}
        <circle cx="110" cy="21" r="8" fill="url(#hc-gem-m)" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="107.5" cy="18.5" r="2.2" fill="#FFFFFF" />
        <circle cx="21" cy="54" r="5.5" fill="url(#hc-gem-v)" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="199" cy="54" r="5.5" fill="url(#hc-gem-o)" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="60" cy="48" r="4" fill="#D7E2EA" opacity="0.85" />
        <circle cx="160" cy="48" r="4" fill="#D7E2EA" opacity="0.85" />
      </g>
    </svg>
  );
}

function HeroCommandCubeAsset() {
  return (
    <svg
      viewBox="0 0 180 180"
      className="w-full h-auto drop-shadow-[0_18px_38px_rgba(118,33,176,0.42)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hq-rim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B600A8" />
          <stop offset="32%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#7621B0" />
          <stop offset="100%" stopColor="#BE4C00" />
        </linearGradient>
        <linearGradient id="hq-fill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#261433" stopOpacity="0.92" />
          <stop offset="52%" stopColor="#0E0F16" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#321811" stopOpacity="0.92" />
        </linearGradient>
      </defs>
      <g transform="rotate(-12 90 90)">
        {/* Back 3D keycap plate */}
        <rect
          x="26"
          y="40"
          width="114"
          height="114"
          rx="28"
          fill="url(#hq-rim)"
          opacity="0.38"
        />
        {/* Front beveled obsidian glass keycap */}
        <rect
          x="36"
          y="28"
          width="114"
          height="114"
          rx="28"
          fill="url(#hq-fill)"
          stroke="url(#hq-rim)"
          strokeWidth="5"
        />
        {/* Inner specular glaze */}
        <rect
          x="44"
          y="36"
          width="98"
          height="98"
          rx="22"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.2"
          strokeWidth="1.5"
        />
        {/* Glowing Command ⌘ glyph */}
        <text
          x="93"
          y="106"
          textAnchor="middle"
          fontSize="62"
          fontWeight="400"
          fill="url(#hq-rim)"
          fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif"
        >
          ⌘
        </text>
      </g>
    </svg>
  );
}

export default function HeroSection({ onOpenContact }: HeroSectionProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setParallax({ x: nx, y: ny });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      id="top"
      className="relative z-10 min-h-0 sm:h-screen sm:min-h-[680px] flex flex-col justify-between bg-transparent"
      style={{ overflowX: "clip" }}
    >
      {/* Studio Rim Backlight behind Portrait Shoulders */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 w-[520px] sm:w-[680px] md:w-[780px] h-[360px] sm:h-[460px] rounded-full blur-[130px] opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 50% 62%, rgba(182,0,168,0.65) 0%, rgba(118,33,176,0.42) 38%, rgba(190,76,0,0.28) 65%, transparent 82%)",
        }}
      />

      {/* Floating Glassy 3D Command Cube (Left) — lower on tablet, equal edge distance */}
      <div
        className="pointer-events-none absolute left-[6%] sm:left-[8%] md:left-[9%] lg:left-[11%] xl:left-[14%] top-[48%] sm:top-[52%] md:top-[52%] lg:top-[44%] z-10 w-[50px] sm:w-[76px] md:w-[92px] lg:w-[108px] xl:w-[132px]"
        style={{
          transform: `translate3d(${-parallax.x * 18}px, ${-parallax.y * 14}px, 0)`,
          transition: "transform 0.35s ease-out",
        }}
      >
        <motion.div
          animate={{ y: [0, -14, 0], rotate: [0, -2, 1.5, 0] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <HeroCommandCubeAsset />
        </motion.div>
      </div>

      {/* Floating Glassy 3D Crown (Right) — higher on tablet, equal edge distance */}
      <div
        className="pointer-events-none absolute right-[6%] sm:right-[8%] md:right-[9%] lg:right-[10%] xl:right-[13%] top-[33%] sm:top-[32%] md:top-[32%] lg:top-[36%] z-10 w-[58px] sm:w-[84px] md:w-[100px] lg:w-[118px] xl:w-[144px]"
        style={{
          transform: `translate3d(${parallax.x * 20}px, ${parallax.y * 16}px, 0)`,
          transition: "transform 0.35s ease-out",
        }}
      >
        <motion.div
          animate={{ y: [0, -16, 0], rotate: [0, 2.5, -1.5, 0] }}
          transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <HeroCrownAsset />
        </motion.div>
      </div>

      {/* Single Floating Frosted Credibility Pill (Mid-Right) */}
      <div
        className="hidden lg:block absolute right-[6%] xl:right-[9%] top-[62%] z-20"
        style={{
          transform: `translate3d(${parallax.x * 10}px, ${parallax.y * 8}px, 0)`,
          transition: "transform 0.4s ease-out",
        }}
      >
        <FadeIn delay={0.65} y={16}>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0C0C0C]/70 backdrop-blur-xl px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#D7E2EA]/90 shadow-[0_12px_32px_rgba(0,0,0,0.6)]">
            <Sparkles className="w-3.5 h-3.5 text-[#B600A8]" />
            <span>Building Mahasya @ StejasSYS</span>
          </div>
        </FadeIn>
      </div>

      {/* Clean Minimal Top Bar (navigation lives on creative left SideNavbar) */}
      <FadeIn
        as="header"
        delay={0}
        y={-20}
        className="relative z-30 flex items-center justify-between px-5 sm:px-8 md:px-20 pt-5 md:pt-7"
      >
        {/* Brand mark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[#D7E2EA] hover:opacity-80 transition-opacity"
        >
          <span className="text-lg sm:text-xl font-bold tracking-tight uppercase">
            KING
            <span className="font-stylish text-[#BBCCD7] text-2xl leading-none">
              .
            </span>
          </span>
        </a>

        {/* Right Action — compact gradient Contact Me button (laptop/desktop only) */}
        <div className="hidden lg:block">
          <ContactButton
            onClick={onOpenContact}
            label="Contact Me"
            className="!px-6 !py-2.5 !text-xs"
          />
        </div>
      </FadeIn>

      {/* Editorial Hero Heading: Normal first text + Stylish italic serif second word */}
      <div className="relative z-20 px-4 mt-0 sm:-mt-8 md:-mt-10 lg:-mt-12 text-center">
        <FadeIn delay={0.15} y={40}>
          <h1 className="select-none leading-[1.12] tracking-tight">
            <span className="inline-block font-light text-[#D7E2EA] text-[10vw] sm:text-[9vw] md:text-[8vw] lg:text-[7vw] mr-3 sm:mr-5 md:mr-6 align-baseline">
              Hi, I&apos;m
            </span>
            <span className="inline-block font-stylish hero-heading text-[16vw] sm:text-[14.5vw] md:text-[13vw] lg:text-[11.2vw] pr-2 sm:pr-3 pb-2 align-baseline">
              Raja
            </span>
          </h1>
          <p className="mt-1 text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.35em] text-[#BBCCD7]/65 font-light">
            Arumuga Raja P · Full-Stack Developer
          </p>
        </FadeIn>
      </div>

      {/* Centered Magnetic Real Portrait — Pure cutout, no frame */}
      <div className="relative mx-auto mt-4 w-[340px] sm:mt-0 sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:bottom-0 z-10 sm:w-[clamp(440px,62vh,620px)] md:w-[clamp(500px,66vh,680px)] lg:w-[clamp(480px,64vh,620px)] xl:w-[clamp(520px,66vh,680px)] 2xl:w-[clamp(560px,68vh,740px)] pointer-events-auto">
        <FadeIn delay={0.45} y={36}>
          <Magnet
            padding={150}
            magnetStrength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            wrapperClassName="w-full flex justify-center"
            innerClassName="w-full flex justify-center"
          >
            <img
              src="/profile-cutout.png"
              alt="Arumuga Raja P"
              className="w-full h-auto object-contain select-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, #000 84%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, #000 84%, transparent 100%)",
              }}
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar + Embedded Hero Tech Stack Marquee */}
      <div className="relative z-20 flex flex-col sm:mt-auto">
        <div className="flex items-end justify-between px-5 sm:px-6 md:px-12 pb-4 pt-2 sm:pt-0 sm:pb-5">
          <FadeIn delay={0.35} y={20}>
            <p
              className="text-[#D7E2EA]/85 font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[220px] md:max-w-[260px]"
              style={{ fontSize: "clamp(0.7rem, 1.1vw, 1.05rem)" }}
            >
              crafting striking &amp; scalable web products with modern design
            </p>
          </FadeIn>

          <FadeIn delay={0.5} y={20} className="lg:hidden">
            <ContactButton
              onClick={onOpenContact}
              label="Contact Me"
              className="!px-5 !py-2.5 sm:!px-6 sm:!py-3 !text-[10px] sm:!text-xs"
            />
          </FadeIn>
        </div>

        <TechStackMarquee />
      </div>
    </section>
  );
}
