"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import TechMarquee from "@/components/TechMarquee"
import { scrollTo } from "@/lib/use-lenis"
import { USER } from "@/lib/portfolio-data"

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const stageOpacity = useTransform(scrollYProgress, [0, 0.42], [1, 0])
  const stageBlur = useTransform(scrollYProgress, [0, 0.42], ["blur(0px)", "blur(9px)"])
  const stageY = useTransform(scrollYProgress, [0, 0.42], [0, -34])

  const go = (id: string) => scrollTo(`#${id}`)

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-ink text-cream"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 hero-grain opacity-50 [mask-image:radial-gradient(70%_60%_at_50%_45%,#000_20%,transparent_100%)]" />
        <div className="absolute left-1/2 top-[46%] h-[78vh] w-[78vh] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(183,243,74,0.16)_0%,rgba(111,154,34,0.08)_38%,transparent_68%)] blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      <h1 className="sr-only">
        Built by Arumuga Raja P — Full-Stack Developer
      </h1>

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1500px] flex-col px-5 pb-8 pt-24 sm:px-8 lg:px-10 lg:pb-10">
        {/* ---------------- Mobile composition ---------------- */}
        <div className="flex flex-1 flex-col lg:hidden">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="font-display text-[clamp(3.35rem,16vw,5.6rem)] font-black uppercase leading-[0.88] tracking-[-0.045em] text-cream"
          >
            <span className="block">
              Built{" "}
              <span className="font-serif text-[1.06em] font-normal normal-case italic tracking-[-0.02em] text-lime">
                by
              </span>
            </span>
            <span className="block">Arumuga</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: EASE }}
            className="relative -mt-2 flex h-[44vh] max-h-[430px] min-h-[300px] w-full items-end justify-center"
          >
            <Image
              src="/profile.png"
              alt="Arumuga Raja P"
              width={1254}
              height={1254}
              priority
              sizes="(max-width: 1024px) 80vw, 640px"
              className="h-full w-auto max-w-none select-none object-contain object-bottom [mask-image:linear-gradient(to_bottom,#000_84%,transparent_100%)] drop-shadow-[0_24px_50px_rgba(0,0,0,0.5)]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: EASE }}
            className="relative z-20 mt-3"
          >
            <p className="max-w-[260px] text-xl leading-snug tracking-[-0.01em] text-cream sm:text-2xl">
              Full-stack developer &amp; creative engineer.
            </p>

            <p className="mt-5 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/70">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              Open to full-stack &amp; international roles
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button
                onClick={() => go("work")}
                className="group inline-flex items-center gap-6 bg-lime px-6 py-4 text-sm font-medium tracking-[-0.01em] text-ink transition-colors hover:bg-lime-300"
              >
                View my work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => go("contact")}
                className="group inline-flex items-center gap-2 border-b border-cream/40 pb-1 text-sm font-medium text-cream transition-colors hover:border-lime hover:text-lime"
              >
                Work with me
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* ---------------- Desktop composition ---------------- */}
        <div className="relative hidden min-h-0 flex-1 lg:block">
          {/* Portrait */}
          <motion.div
            style={{ opacity: stageOpacity, filter: stageBlur, y: stageY }}
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: EASE }}
            className="absolute inset-0 z-10 flex items-end justify-center"
          >
            <Image
              src="/profile.png"
              alt="Arumuga Raja P"
              width={1254}
              height={1254}
              priority
              sizes="60vw"
              className="h-full max-h-[700px] w-auto max-w-none select-none object-contain object-bottom [mask-image:linear-gradient(to_bottom,#000_84%,transparent_100%)] drop-shadow-[0_30px_70px_rgba(0,0,0,0.55)]"
            />
          </motion.div>

          {/* Giant display title */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: stageOpacity, filter: stageBlur }}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.05, ease: EASE }}
            className="pointer-events-none absolute inset-x-0 top-[54%] z-20 flex items-baseline justify-between whitespace-nowrap font-display text-[clamp(4rem,9.2vw,8.6rem)] font-black uppercase leading-none tracking-[-0.045em] text-cream [text-shadow:0_8px_44px_rgba(8,10,7,0.9),0_2px_10px_rgba(8,10,7,0.5)]"
          >
            <span>Built</span>
            <span className="font-serif text-[1.12em] font-normal normal-case italic tracking-[-0.02em] text-lime">
              by
            </span>
            <span>Arumuga</span>
          </motion.div>
        </div>

        {/* Desktop bottom row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
          className="relative z-20 mt-8 hidden items-end justify-between gap-10 lg:flex"
        >
          <div>
            <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-cream/70">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              Open to full-stack &amp; international roles
            </p>
            <div className="mt-4 flex items-center gap-7">
              <button
                onClick={() => go("work")}
                className="group inline-flex items-center gap-8 bg-lime px-6 py-4 text-sm font-medium tracking-[-0.01em] text-ink transition-colors hover:bg-lime-300"
              >
                View my work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => go("contact")}
                className="group inline-flex items-center gap-2 border-b border-cream/40 pb-1 text-sm font-medium text-cream transition-colors hover:border-lime hover:text-lime"
              >
                Work with me
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          <div className="shrink-0 border-b border-cream/25 pb-4 text-right text-[22px] leading-[1.25] tracking-[-0.015em] text-cream/95">
            Full-stack developer
            <br />
            &amp; creative engineer.
          </div>
        </motion.div>
      </div>

      {/* Tech marquee */}
      <div className="relative border-t border-white/[0.08] pb-5 pt-5">
        <p className="mb-2 px-5 font-mono text-[10px] uppercase tracking-[0.24em] text-cream/40 sm:px-8 lg:px-10">
          Tech I build with
        </p>
        <TechMarquee />
      </div>
    </section>
  )
}
