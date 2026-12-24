"use client"

import React, { useEffect, useRef, useState } from "react"
import { Sparkles, User } from "lucide-react"

type EyeOffset = { x: number; y: number }

export default function InteractiveCartoonAvatar() {
  const containerRef = useRef<HTMLDivElement>(null)
  const targetRef = useRef<EyeOffset>({ x: 0, y: 0 })
  const currentRef = useRef<EyeOffset>({ x: 0, y: 0 })
  const rafRef = useRef<number | null>(null)

  const [eyeOffset, setEyeOffset] = useState<EyeOffset>({ x: 0, y: 0 })
  const [isBlinking, setIsBlinking] = useState(false)
  const [showPhoto, setShowPhoto] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  // Track mouse cursor smoothly with lerp
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      // Eyes sit roughly at 44% height from top of the portrait box
      const centerX = rect.left + rect.width * 0.5
      const centerY = rect.top + rect.height * 0.44

      const dx = e.clientX - centerX
      const dy = e.clientY - centerY
      const dist = Math.hypot(dx, dy) || 1
      const maxPull = Math.min(1, dist / 260)

      targetRef.current = {
        x: (dx / dist) * maxPull,
        y: (dy / dist) * maxPull,
      }
    }

    const handleMouseLeave = () => {
      targetRef.current = { x: 0, y: 0 }
    }

    const animate = () => {
      const ease = 0.14
      const nextX = currentRef.current.x + (targetRef.current.x - currentRef.current.x) * ease
      const nextY = currentRef.current.y + (targetRef.current.y - currentRef.current.y) * ease
      currentRef.current = { x: nextX, y: nextY }
      setEyeOffset({ x: nextX, y: nextY })
      rafRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    document.addEventListener("mouseleave", handleMouseLeave)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  // Natural blinking loop
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>
    const scheduleBlink = () => {
      const delay = 2600 + Math.random() * 3200
      timeoutId = setTimeout(() => {
        setIsBlinking(true)
        setTimeout(() => {
          setIsBlinking(false)
          scheduleBlink()
        }, 145)
      }, delay)
    }
    scheduleBlink()
    return () => clearTimeout(timeoutId)
  }, [])

  const triggerBlink = () => {
    setIsBlinking(true)
    setTimeout(() => setIsBlinking(false), 160)
  }

  // Max pupil movement in SVG units
  const pupilX = eyeOffset.x * 8.5
  const pupilY = eyeOffset.y * 5.2
  const browLift = -Math.max(0, -eyeOffset.y) * 2.4 - (isHovered ? 1.6 : 0)
  const headShiftX = eyeOffset.x * 5
  const headShiftY = eyeOffset.y * 3

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={triggerBlink}
      className="relative w-full aspect-[4/5] select-none cursor-pointer group"
      title="Move your cursor — my eyes follow you! Click to blink."
    >
      {/* Subtle silver-blue ambient rim glow behind portrait */}
      <div
        className="pointer-events-none absolute inset-x-[12%] top-[10%] bottom-[8%] rounded-full blur-3xl opacity-35 transition-opacity duration-500 group-hover:opacity-55"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(187, 204, 215, 0.55), rgba(100, 105, 115, 0.15) 55%, transparent 78%)",
        }}
      />

      {showPhoto ? (
        /* Real Photo mode */
        <div className="relative w-full h-full flex items-end justify-center overflow-hidden rounded-[44px]">
          <img
            src="/profile.png"
            alt="Arumuga Raja P"
            className="w-full h-full object-cover object-top drop-shadow-[0_24px_40px_rgba(0,0,0,0.85)]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 72%, transparent 100%)",
              maskImage: "linear-gradient(to bottom, #000 72%, transparent 100%)",
            }}
          />
        </div>
      ) : (
        /* Stylized 3D Cartoon Avatar of Arumuga Raja with interactive mouse-tracking eyes */
        <svg
          viewBox="0 0 420 500"
          className="relative w-full h-full overflow-visible drop-shadow-[0_28px_45px_rgba(0,0,0,0.75)]"
          role="img"
          aria-label="Interactive cartoon portrait of Arumuga Raja P with eyes following the cursor"
        >
          <defs>
            {/* Skin 3D shading */}
            <radialGradient id="skinFace" cx="50%" cy="38%" r="58%">
              <stop offset="0%" stopColor="#E4A87E" />
              <stop offset="55%" stopColor="#C8885E" />
              <stop offset="100%" stopColor="#8F5534" />
            </radialGradient>
            <linearGradient id="skinNeck" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7C462A" />
              <stop offset="45%" stopColor="#B87950" />
              <stop offset="100%" stopColor="#945937" />
            </linearGradient>
            <radialGradient id="earGrad" cx="40%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#D39369" />
              <stop offset="100%" stopColor="#8B5130" />
            </radialGradient>
            <radialGradient id="cheekGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E57A65" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#E57A65" stopOpacity="0" />
            </radialGradient>

            {/* Hair 3D volume */}
            <radialGradient id="hairMain" cx="45%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#3B404C" />
              <stop offset="35%" stopColor="#1B1D23" />
              <stop offset="100%" stopColor="#090A0D" />
            </radialGradient>
            <linearGradient id="hairRim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#BBCCD7" stopOpacity="0.45" />
              <stop offset="40%" stopColor="#646973" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </linearGradient>

            {/* Beard */}
            <linearGradient id="beardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#262830" />
              <stop offset="100%" stopColor="#0B0C0F" />
            </linearGradient>

            {/* Navy suit blazer */}
            <linearGradient id="blazerMain" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#25355B" />
              <stop offset="45%" stopColor="#17233E" />
              <stop offset="100%" stopColor="#0C1324" />
            </linearGradient>
            <linearGradient id="blazerLapelL" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2D406C" />
              <stop offset="100%" stopColor="#121C33" />
            </linearGradient>
            <linearGradient id="blazerLapelR" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2D406C" />
              <stop offset="100%" stopColor="#10192E" />
            </linearGradient>
            <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F5F7FA" />
              <stop offset="65%" stopColor="#DFE5EC" />
              <stop offset="100%" stopColor="#B8C4D0" />
            </linearGradient>

            {/* Eye sclera & iris */}
            <radialGradient id="scleraGrad" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="75%" stopColor="#EEF2F5" />
              <stop offset="100%" stopColor="#C8D0D8" />
            </radialGradient>
            <radialGradient id="irisGrad" cx="42%" cy="38%" r="58%">
              <stop offset="0%" stopColor="#5C3A21" />
              <stop offset="65%" stopColor="#2B180C" />
              <stop offset="100%" stopColor="#0E0804" />
            </radialGradient>

            {/* Bottom fade mask so shoulders melt into dark hero bottom */}
            <linearGradient id="bottomFade" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0C0C0C" stopOpacity="0" />
              <stop offset="100%" stopColor="#0C0C0C" stopOpacity="1" />
            </linearGradient>

            {/* Clip paths for eyes so pupils stay cleanly inside sclera */}
            <clipPath id="leftEyeClip">
              <ellipse cx="168" cy="212" rx="22" ry={isBlinking ? 2 : 16} />
            </clipPath>
            <clipPath id="rightEyeClip">
              <ellipse cx="252" cy="212" rx="22" ry={isBlinking ? 2 : 16} />
            </clipPath>
          </defs>

          {/* Back hair silhouette */}
          <g style={{ transform: `translate(${headShiftX * 0.6}px, ${headShiftY * 0.6}px)` }}>
            <path
              d="M95 190 C84 130, 108 68, 178 52 C238 38, 304 62, 326 118 C340 155, 330 208, 314 232 C308 242, 294 252, 290 250 L126 250 C110 236, 98 214, 95 190 Z"
              fill="#0E1014"
            />
          </g>

          {/* Shoulders & Tailored Navy Blazer */}
          <g>
            <path
              d="M34 500 C36 426, 62 372, 128 348 L210 330 L292 348 C358 372, 384 426, 386 500 Z"
              fill="url(#blazerMain)"
              stroke="rgba(187,204,215,0.22)"
              strokeWidth="1.5"
            />
            {/* Shoulder rim highlights */}
            <path
              d="M52 435 C66 392, 92 365, 134 350"
              fill="none"
              stroke="rgba(187,204,215,0.35)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M368 435 C354 392, 328 365, 286 350"
              fill="none"
              stroke="rgba(187,204,215,0.35)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* White open-collar dress shirt V */}
            <path
              d="M158 338 L210 362 L262 338 L244 480 L176 480 Z"
              fill="url(#shirtGrad)"
            />
            {/* Shirt buttons */}
            <circle cx="210" cy="408" r="3" fill="#B8C2CC" />
            <circle cx="210" cy="438" r="3" fill="#B8C2CC" />
            {/* Collar flaps */}
            <path
              d="M164 318 L184 352 L166 382 L144 344 Z"
              fill="#FFFFFF"
              stroke="#D0D8E0"
              strokeWidth="1"
            />
            <path
              d="M256 318 L236 352 L254 382 L276 344 Z"
              fill="#F3F6FA"
              stroke="#D0D8E0"
              strokeWidth="1"
            />
            {/* Blazer lapels */}
            <path
              d="M144 342 L176 388 L194 495 L154 495 L116 402 L134 368 Z"
              fill="url(#blazerLapelL)"
              stroke="rgba(187,204,215,0.16)"
              strokeWidth="1"
            />
            <path
              d="M276 342 L244 388 L226 495 L266 495 L304 402 L286 368 Z"
              fill="url(#blazerLapelR)"
              stroke="rgba(187,204,215,0.16)"
              strokeWidth="1"
            />
            {/* Pocket welt */}
            <path
              d="M272 442 L330 436"
              stroke="rgba(187,204,215,0.28)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>

          {/* Neck */}
          <path
            d="M174 285 L246 285 L252 344 C236 366, 184 366, 168 344 Z"
            fill="url(#skinNeck)"
          />
          {/* Chin shadow on neck */}
          <ellipse cx="210" cy="306" rx="34" ry="18" fill="#5D3019" opacity="0.45" />

          {/* Head Group (subtle mouse parallax) */}
          <g
            style={{
              transform: `translate(${headShiftX}px, ${headShiftY}px)`,
              transition: "transform 0.12s ease-out",
            }}
          >
            {/* Left & Right Ears */}
            <ellipse cx="122" cy="222" rx="18" ry="25" fill="url(#earGrad)" />
            <ellipse cx="125" cy="222" rx="8" ry="14" fill="#8C5231" opacity="0.55" />
            <ellipse cx="298" cy="222" rx="18" ry="25" fill="url(#earGrad)" />
            <ellipse cx="295" cy="222" rx="8" ry="14" fill="#8C5231" opacity="0.55" />

            {/* Face base */}
            <path
              d="M126 176 C126 116, 162 88, 210 88 C258 88, 294 116, 294 176 L294 224 C294 278, 256 318, 210 318 C164 318, 126 278, 126 224 Z"
              fill="url(#skinFace)"
            />

            {/* Soft blush cheeks */}
            <ellipse cx="158" cy="242" rx="22" ry="12" fill="url(#cheekGlow)" />
            <ellipse cx="262" cy="242" rx="22" ry="12" fill="url(#cheekGlow)" />

            {/* Forehead soft light */}
            <ellipse cx="210" cy="148" rx="46" ry="20" fill="#F2C099" opacity="0.22" />

            {/* Neat short full beard & jawline contour */}
            <path
              d="M128 228 C128 264, 146 300, 178 313 C196 320, 224 320, 242 313 C274 300, 292 264, 292 228 L286 228 C280 250, 272 266, 258 272 C246 277, 232 272, 224 268 L196 268 C188 272, 174 277, 162 272 C148 266, 140 250, 134 228 Z"
              fill="url(#beardGrad)"
              opacity="0.93"
            />
            {/* Beard sideburn taper */}
            <path d="M127 204 L138 206 L136 244 L126 232 Z" fill="#17191F" />
            <path d="M293 204 L282 206 L284 244 L294 232 Z" fill="#17191F" />

            {/* Mustache */}
            <path
              d="M174 268 C182 256, 198 254, 210 259 C222 254, 238 256, 246 268 C236 270, 222 267, 210 264 C198 267, 184 270, 174 268 Z"
              fill="#15171C"
            />
            {/* Subtle chin patch beneath lip */}
            <ellipse cx="210" cy="288" rx="14" ry="8" fill="#17191F" opacity="0.85" />

            {/* Friendly confident smile */}
            <path
              d="M188 275 C198 283, 222 283, 232 275"
              fill="none"
              stroke="#6B2E22"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M192 276 C201 280, 219 280, 228 276"
              fill="none"
              stroke="#E29A86"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.85"
            />

            {/* Sculpted 3D nose */}
            <path
              d="M210 206 C207 224, 200 238, 197 244 C194 250, 202 255, 210 255 C218 255, 226 250, 223 244 C220 238, 213 224, 210 206 Z"
              fill="#BC7A52"
              opacity="0.65"
            />
            <ellipse cx="210" cy="248" rx="9" ry="5" fill="#EBB48B" opacity="0.45" />
            <ellipse cx="201" cy="251" rx="3.2" ry="2.2" fill="#6E3D22" opacity="0.6" />
            <ellipse cx="219" cy="251" rx="3.2" ry="2.2" fill="#6E3D22" opacity="0.6" />

            {/* Expressive Eyebrows */}
            <g style={{ transform: `translateY(${browLift}px)`, transition: "transform 0.14s ease-out" }}>
              <path
                d="M142 188 C154 176, 174 174, 192 183"
                fill="none"
                stroke="#14161B"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <path
                d="M228 183 C246 174, 266 176, 278 188"
                fill="none"
                stroke="#14161B"
                strokeWidth="9"
                strokeLinecap="round"
              />
            </g>

            {/* LEFT EYE (Interactive Mouse-Tracking!) */}
            <g>
              <ellipse
                cx="168"
                cy="212"
                rx="22"
                ry={isBlinking ? 2 : 16}
                fill="url(#scleraGrad)"
                stroke="#2A1C16"
                strokeWidth="2.5"
                style={{ transition: "ry 0.08s ease-out" }}
              />
              <g clipPath="url(#leftEyeClip)">
                <g transform={`translate(${pupilX}, ${pupilY})`}>
                  <circle cx="168" cy="212" r="11.5" fill="url(#irisGrad)" />
                  <circle cx="168" cy="212" r="6" fill="#090706" />
                  <circle cx="163" cy="207" r="3.4" fill="#FFFFFF" />
                  <circle cx="172" cy="216" r="1.4" fill="#FFFFFF" opacity="0.7" />
                </g>
              </g>
              {/* Upper eyelid crease */}
              <path
                d={isBlinking ? "M145 212 Q168 215 191 212" : "M145 204 Q168 190 191 205"}
                fill="none"
                stroke="#181210"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </g>

            {/* RIGHT EYE (Interactive Mouse-Tracking!) */}
            <g>
              <ellipse
                cx="252"
                cy="212"
                rx="22"
                ry={isBlinking ? 2 : 16}
                fill="url(#scleraGrad)"
                stroke="#2A1C16"
                strokeWidth="2.5"
                style={{ transition: "ry 0.08s ease-out" }}
              />
              <g clipPath="url(#rightEyeClip)">
                <g transform={`translate(${pupilX}, ${pupilY})`}>
                  <circle cx="252" cy="212" r="11.5" fill="url(#irisGrad)" />
                  <circle cx="252" cy="212" r="6" fill="#090706" />
                  <circle cx="247" cy="207" r="3.4" fill="#FFFFFF" />
                  <circle cx="256" cy="216" r="1.4" fill="#FFFFFF" opacity="0.7" />
                </g>
              </g>
              {/* Upper eyelid crease */}
              <path
                d={isBlinking ? "M229 212 Q252 215 275 212" : "M229 205 Q252 190 275 204"}
                fill="none"
                stroke="#181210"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </g>

            {/* Thick Voluminous Wavy Hair (matching Arumuga Raja's signature hair) */}
            <path
              d="M118 190 C106 160, 102 118, 128 88 C146 66, 174 52, 210 50 C252 48, 286 64, 304 94 C324 126, 318 168, 302 192 C296 170, 290 148, 272 132 C258 118, 232 118, 210 124 C186 130, 162 126, 144 138 C128 149, 124 170, 118 190 Z"
              fill="url(#hairMain)"
            />
            {/* Top voluminous wave */}
            <path
              d="M132 108 C144 64, 198 34, 246 46 C284 56, 306 84, 298 112 C276 92, 244 88, 206 96 C172 104, 148 116, 132 108 Z"
              fill="#191B22"
            />
            {/* Glossy wavy strand highlights */}
            <path
              d="M150 96 C172 68, 218 54, 260 66"
              fill="none"
              stroke="url(#hairRim)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M168 116 C192 98, 232 94, 266 106"
              fill="none"
              stroke="rgba(187,204,215,0.22)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Playful front curl tufts */}
            <path
              d="M138 118 C148 140, 166 148, 186 140 C172 130, 160 120, 148 114 Z"
              fill="#12141A"
            />
            <path
              d="M206 116 C220 132, 240 136, 258 128 C242 120, 224 114, 206 116 Z"
              fill="#12141A"
            />
          </g>

          {/* Soft bottom vignette so the bust blends seamlessly into #0C0C0C */}
          <rect x="0" y="425" width="420" height="75" fill="url(#bottomFade)" />
        </svg>
      )}

      {/* Subtle mode toggle pill (Cartoon <-> Real Photo) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          setShowPhoto((prev) => !prev)
        }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/35 bg-[#0C0C0C]/80 backdrop-blur-md px-3.5 py-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-widest text-[#D7E2EA] opacity-80 hover:opacity-100 hover:border-[#BBCCD7] transition-all"
      >
        {showPhoto ? (
          <>
            <Sparkles className="w-3 h-3 text-[#BBCCD7]" />
            Cartoon Eyes
          </>
        ) : (
          <>
            <User className="w-3 h-3 text-[#BBCCD7]" />
            Real Photo
          </>
        )}
      </button>
    </div>
  )
}
