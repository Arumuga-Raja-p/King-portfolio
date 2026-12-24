"use client"

import React, { useRef } from "react"
import { motion, useScroll, useTransform, MotionValue } from "framer-motion"

type AnimatedTextProps = {
  text: string
  className?: string
  style?: React.CSSProperties
}

type CharProps = {
  char: string
  progress: MotionValue<number>
  range: [number, number]
}

function Char({ char, progress, range }: CharProps) {
  const opacity = useTransform(progress, range, [0.2, 1])

  return (
    <span className="relative inline-block">
      <span className="opacity-20">{char === " " ? "\u00A0" : char}</span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0"
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    </span>
  )
}

export default function AnimatedText({ text, className = "", style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  })

  const words = text.split(" ")
  const totalChars = text.length
  let charIndex = 0

  return (
    <p ref={containerRef} className={className} style={style}>
      {words.map((word, wordIdx) => {
        const wordChars = word.split("")
        const wordElement = (
          <span key={wordIdx} className="inline-block whitespace-nowrap">
            {wordChars.map((char, idx) => {
              const start = charIndex / totalChars
              const end = (charIndex + 1) / totalChars
              charIndex++
              return (
                <Char
                  key={`${wordIdx}-${idx}`}
                  char={char}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              )
            })}
          </span>
        )
        // Account for space between words
        if (wordIdx < words.length - 1) {
          charIndex++
        }
        return (
          <React.Fragment key={wordIdx}>
            {wordElement}
            {wordIdx < words.length - 1 && " "}
          </React.Fragment>
        )
      })}
    </p>
  )
}
