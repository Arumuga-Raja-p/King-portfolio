"use client"

import React from "react"
import { motion } from "framer-motion"

type AssetProps = {
  className?: string
  floatDelay?: number
}

function FloatWrap({
  children,
  className = "",
  floatDelay = 0,
}: AssetProps & { children: React.ReactNode }) {
  return (
    <motion.div
      animate={{ y: [0, -14, 0], rotate: [0, 2.5, -1.5, 0] }}
      transition={{
        duration: 6.5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: floatDelay,
      }}
      className={`pointer-events-none select-none ${className}`}
    >
      {children}
    </motion.div>
  )
}

/** Iridescent chrome 3D Cursor (real glassy render) */
export function GlassCursorAsset({ className = "", floatDelay = 0 }: AssetProps) {
  return (
    <FloatWrap className={className} floatDelay={floatDelay}>
      <img
        src="/glass-cursor.png"
        alt=""
        aria-hidden="true"
        className="w-full h-auto object-contain select-none"
        style={{
          mixBlendMode: "screen",
          WebkitMaskImage: "radial-gradient(circle at 50% 50%, #000 56%, transparent 94%)",
          maskImage: "radial-gradient(circle at 50% 50%, #000 56%, transparent 94%)",
        }}
      />
    </FloatWrap>
  )
}

/** Iridescent holographic 3D Code Bracket Prism (real glassy render) */
export function GlassCodeAsset({ className = "", floatDelay = 0.8 }: AssetProps) {
  return (
    <FloatWrap className={className} floatDelay={floatDelay}>
      <img
        src="/glass-code.jpg"
        alt=""
        aria-hidden="true"
        className="w-full h-auto object-contain select-none"
        style={{
          mixBlendMode: "screen",
          WebkitMaskImage: "radial-gradient(circle at 50% 50%, #000 58%, transparent 95%)",
          maskImage: "radial-gradient(circle at 50% 50%, #000 58%, transparent 95%)",
        }}
      />
    </FloatWrap>
  )
}

/** Iridescent faceted 3D Diamond Crystal */
export function GlassCrystalAsset({ className = "", floatDelay = 0.4 }: AssetProps) {
  return (
    <FloatWrap className={className} floatDelay={floatDelay}>
      <svg
        viewBox="0 0 180 180"
        className="w-full h-auto drop-shadow-[0_18px_36px_rgba(230,28,200,0.3)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cry-rim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#22F3D1" />
            <stop offset="65%" stopColor="#7C5CFF" />
            <stop offset="100%" stopColor="#E61CC8" />
          </linearGradient>
          <linearGradient id="cry-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B2E68" />
            <stop offset="100%" stopColor="#141826" />
          </linearGradient>
          <linearGradient id="cry-left" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1C3F4D" />
            <stop offset="100%" stopColor="#10121B" />
          </linearGradient>
          <linearGradient id="cry-right" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F1E5A" />
            <stop offset="100%" stopColor="#12111C" />
          </linearGradient>
        </defs>
        <g transform="rotate(14 90 90)">
          <polygon points="90,18 144,68 90,82 36,68" fill="url(#cry-top)" stroke="url(#cry-rim)" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="36,68 90,82 90,162" fill="url(#cry-left)" stroke="url(#cry-rim)" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="144,68 90,82 90,162" fill="url(#cry-right)" stroke="url(#cry-rim)" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="90,18 112,68 90,82 68,68" fill="#FFFFFF" opacity="0.18" />
          <line x1="90" y1="18" x2="90" y2="162" stroke="#FFFFFF" strokeWidth="2" opacity="0.7" />
        </g>
      </svg>
    </FloatWrap>
  )
}

/** Iridescent 3D Glass Torus Ring */
export function GlassRingAsset({ className = "", floatDelay = 1.1 }: AssetProps) {
  return (
    <FloatWrap className={className} floatDelay={floatDelay}>
      <svg
        viewBox="0 0 180 180"
        className="w-full h-auto drop-shadow-[0_18px_36px_rgba(124,92,255,0.34)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ring-rim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22F3D1" />
            <stop offset="28%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#7C5CFF" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
          <linearGradient id="ring-inner" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E61CC8" />
            <stop offset="50%" stopColor="#1B1D2C" />
            <stop offset="100%" stopColor="#22F3D1" />
          </linearGradient>
        </defs>
        <ellipse
          cx="90"
          cy="94"
          rx="58"
          ry="40"
          transform="rotate(-22 90 94)"
          fill="none"
          stroke="url(#ring-inner)"
          strokeWidth="26"
          opacity="0.72"
        />
        <ellipse
          cx="90"
          cy="86"
          rx="58"
          ry="40"
          transform="rotate(-22 90 86)"
          fill="none"
          stroke="url(#ring-rim)"
          strokeWidth="16"
        />
        <ellipse
          cx="90"
          cy="86"
          rx="58"
          ry="40"
          transform="rotate(-22 90 86)"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeDasharray="65 240"
          strokeLinecap="round"
          opacity="0.92"
        />
      </svg>
    </FloatWrap>
  )
}
