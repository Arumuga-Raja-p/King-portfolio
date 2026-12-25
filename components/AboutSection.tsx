"use client";

import React from "react";
import FadeIn from "./FadeIn";
import AnimatedText from "./AnimatedText";
import ContactButton from "./ContactButton";

type AboutSectionProps = {
  onOpenContact: () => void;
};

export default function AboutSection({ onOpenContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative z-10 min-h-screen flex items-center justify-center bg-transparent px-5 sm:px-8 md:px-10 py-20 overflow-hidden"
    >
      {/* 4 Decorative 3D Corner Images */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px]"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt="3D moon decoration"
          loading="lazy"
          className="w-full h-auto object-contain"
        />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px]"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt="3D geometric object"
          loading="lazy"
          className="w-full h-auto object-contain"
        />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px]"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt="3D lego decoration"
          loading="lazy"
          className="w-full h-auto object-contain"
        />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px]"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt="3D abstract group"
          loading="lazy"
          className="w-full h-auto object-contain"
        />
      </FadeIn>

      {/* Centered Content */}
      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24 w-full px-4 sm:px-8 lg:px-16">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40} className="text-center">
            <p className="text-[11px] uppercase tracking-[0.4em] text-[#BBCCD7]/60 mb-3 font-light">
              01 &nbsp;/&nbsp; Story
            </p>
            <h2
              className="leading-[0.95] tracking-tight"
              style={{ fontSize: "clamp(3rem, 11vw, 130px)" }}
            >
              <span className="font-light text-[#D7E2EA] mr-3 sm:mr-5">
                About
              </span>
              <span className="font-stylish hero-heading pr-2">me.</span>
            </h2>
          </FadeIn>

          <AnimatedText
            text="I'm Arumuga Raja P, a Computer Science graduate from SCAD College of Engineering and Technology, Tirunelveli, currently working as a Full-Stack Developer at StejasSYS on Mahasya — a production wellness and e-commerce platform. Previously a Front-End Intern at ICANIO Technologies, I specialize in building fast, scalable web applications with Next.js, React, TypeScript, Node.js, Tailwind CSS, PostgreSQL, Prisma, Supabase, Razorpay, and headless CMS tools like Sanity and Directus. Driven by clean architecture, sharp problem-solving, and seamless user experiences — let's build something incredible together!"
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[820px]"
            style={{ fontSize: "clamp(1rem, 1.8vw, 1.3rem)" }}
          />
        </div>

        <FadeIn delay={0.15} y={20}>
          <ContactButton onClick={onOpenContact} label="Contact Me" />
        </FadeIn>
      </div>
    </section>
  );
}
