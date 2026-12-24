"use client";

import React from "react";
import FadeIn from "./FadeIn";
import Magnet from "./Magnet";
import ContactButton from "./ContactButton";

type HeroSectionProps = {
  onOpenContact: () => void;
};

const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function HeroSection({ onOpenContact }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative min-h-0 sm:h-screen sm:min-h-[680px] flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: "clip" }}
    >
      {/* Subtle Ambient Background Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[120px] opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(187,204,215,0.6) 0%, rgba(100,105,115,0.18) 50%, transparent 75%)",
        }}
      />

      {/* Sleek Floating Pill Navbar */}
      <FadeIn
        as="nav"
        delay={0}
        y={-20}
        className="relative z-30 flex items-center justify-between px-5 sm:px-8 md:px-12 pt-5 md:pt-7"
      >
        {/* Brand mark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[#D7E2EA] hover:opacity-80 transition-opacity"
        >
          <span className="text-lg sm:text-xl font-bold tracking-tight">
            AR
            <span className="font-stylish text-[#BBCCD7] text-2xl leading-none">
              .
            </span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-[#BBCCD7]/80">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available
          </span>
        </a>

        {/* Centered Glass Pill Links */}
        <ul className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-xl px-2 py-1.5 list-none shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="block rounded-full px-4 py-1.5 text-[13px] font-normal tracking-wide text-[#D7E2EA]/75 transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Action */}
        <button
          type="button"
          onClick={onOpenContact}
          className="rounded-full border border-[#D7E2EA]/25 bg-white/[0.05] backdrop-blur-md px-4 sm:px-5 py-2 text-xs font-medium tracking-wider uppercase text-[#D7E2EA] transition-all duration-200 hover:bg-[#D7E2EA] hover:text-[#0C0C0C]"
        >
          Let&apos;s Talk
        </button>
      </FadeIn>

      {/* Mobile compact nav pill */}
      <FadeIn
        delay={0.05}
        y={-10}
        className="relative z-30 flex md:hidden justify-center px-4 mt-2"
      >
        <ul className="flex items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-xl px-1.5 py-1 list-none">
          {NAV_LINKS.slice(1).map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="block rounded-full px-3 py-1 text-[11px] font-normal tracking-wide text-[#D7E2EA]/80 hover:bg-white/10 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </FadeIn>

      {/* Editorial Hero Heading: Normal first text + Stylish italic serif second word */}
      <div className="relative z-20 overflow-hidden px-4 mt-2 sm:mt-4 md:mt-2 text-center">
        <FadeIn delay={0.15} y={40}>
          <h1 className="select-none leading-[0.95] tracking-tight">
            <span className="inline-block font-light text-[#D7E2EA] text-[10vw] sm:text-[9vw] md:text-[8vw] lg:text-[7.2vw] mr-3 sm:mr-5 md:mr-6 align-baseline">
              Hi, I&apos;m
            </span>
            <span className="inline-block font-stylish hero-heading text-[16vw] sm:text-[14.5vw] md:text-[13vw] lg:text-[12vw] pr-2 sm:pr-3 align-baseline">
              Raja
            </span>
          </h1>
          <p className="mt-2 text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.35em] text-[#BBCCD7]/65 font-light">
            Arumuga Raja P · Full-Stack Developer
          </p>
        </FadeIn>
      </div>

      {/* Centered Magnetic Real Portrait — Pure cutout, no frame */}
      <div className="relative mx-auto mt-6 w-[300px] sm:mt-0 sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:bottom-0 z-10 sm:w-[390px] md:w-[460px] lg:w-[520px] pointer-events-auto">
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

      {/* Bottom Bar */}
      <div className="relative z-20 flex items-end justify-between px-5 sm:px-6 md:px-12 pb-6 pt-2 sm:pt-0 sm:pb-8 md:pb-10 sm:mt-auto">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA]/85 font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: "clamp(0.7rem, 1.1vw, 1.05rem)" }}
          >
            crafting striking &amp; scalable web products with modern design
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={onOpenContact} label="Contact Me" />
        </FadeIn>
      </div>
    </section>
  );
}
