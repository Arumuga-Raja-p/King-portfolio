"use client"

import React, { useEffect, useRef } from "react"

function shortestAngleDelta(current: number, target: number) {
  let diff = ((target - current + 540) % 360) - 180
  if (diff < -180) diff += 360
  return diff
}

export default function GyroscopeCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const arrowRef = useRef<SVGSVGElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reducedMotion) return

    const cursorEl = cursorRef.current
    const arrowEl = arrowRef.current
    const ringEl = ringRef.current
    if (!cursorEl || !arrowEl || !ringEl) return

    let targetX = -100
    let targetY = -100
    let curX = -100
    let curY = -100
    let prevX = -100
    let prevY = -100
    let curAngle = -45
    let targetAngle = -45
    let curScale = 1
    let isVisible = false
    let isMouseMode = false
    let isHovering = false
    let isPressed = false
    let rafId = 0

    const showForMouse = () => {
      if (!isMouseMode) {
        isMouseMode = true
        document.documentElement.classList.add("gyro-cursor-active")
      }
      if (!isVisible) {
        isVisible = true
        cursorEl.style.opacity = "1"
      }
    }

    const hideForTouch = () => {
      isMouseMode = false
      isVisible = false
      isPressed = false
      isHovering = false
      cursorEl.style.opacity = "0"
      document.documentElement.classList.remove("gyro-cursor-active")
    }

    const isInteractive = (el: EventTarget | null) => {
      if (!(el instanceof Element)) return false
      return Boolean(
        el.closest(
          'a, button, [role="button"], input, textarea, select, label, [data-cursor="interactive"]'
        )
      )
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        hideForTouch()
        return
      }
      targetX = e.clientX
      targetY = e.clientY
      if (!isVisible) {
        curX = targetX
        curY = targetY
        prevX = targetX
        prevY = targetY
      }
      showForMouse()
      isHovering = isInteractive(e.target)
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        hideForTouch()
        return
      }
      showForMouse()
      isPressed = true
    }

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      isPressed = false
    }

    const onMouseLeave = () => {
      isVisible = false
      cursorEl.style.opacity = "0"
    }

    const tick = () => {
      if (isMouseMode) {
        const posEase = 0.22
        curX += (targetX - curX) * posEase
        curY += (targetY - curY) * posEase

        const vx = curX - prevX
        const vy = curY - prevY
        const speed = Math.hypot(vx, vy)

        prevX = curX
        prevY = curY

        if (speed > 0.35) {
          targetAngle = (Math.atan2(vy, vx) * 180) / Math.PI + 90
        }

        const angleDiff = shortestAngleDelta(curAngle, targetAngle)
        curAngle += angleDiff * 0.16

        const targetScale = isPressed ? 0.78 : isHovering ? 1.24 : 1 + Math.min(speed * 0.012, 0.18)
        curScale += (targetScale - curScale) * 0.18

        cursorEl.style.transform = `translate3d(${curX}px, ${curY}px, 0)`
        arrowEl.style.transform = `translate(-50%, -50%) rotate(${curAngle}deg) scale(${curScale})`

        const ringScale = isPressed ? 0.85 : isHovering ? 1.45 : 0.65
        ringEl.style.transform = `translate(-50%, -50%) scale(${ringScale})`
        ringEl.style.opacity = isHovering ? "0.9" : isPressed ? "0.7" : "0.18"
      }

      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerdown", onPointerDown, { passive: true })
    window.addEventListener("pointerup", onPointerUp, { passive: true })
    window.addEventListener("touchstart", hideForTouch, { passive: true })
    document.addEventListener("mouseleave", onMouseLeave)
    rafId = requestAnimationFrame(tick)

    return () => {
      document.documentElement.classList.remove("gyro-cursor-active")
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("pointerup", onPointerUp)
      window.removeEventListener("touchstart", hideForTouch)
      document.removeEventListener("mouseleave", onMouseLeave)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] opacity-0 transition-opacity duration-200"
      style={{
        willChange: "transform",
        mixBlendMode: "difference",
      }}
    >
      {/* Interactive outer gyroscope ring */}
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-9 w-9 rounded-full border border-[#D7E2EA]/80"
        style={{
          willChange: "transform, opacity",
          transition: "border-color 0.2s ease, opacity 0.2s ease",
        }}
      />

      {/* Crisp directional gyroscope arrow pointing straight up at 0deg */}
      <svg
        ref={arrowRef}
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        className="absolute left-0 top-0 drop-shadow-[0_0_8px_rgba(215,226,234,0.45)]"
        style={{ willChange: "transform" }}
      >
        <path
          d="M14 2.5L23.5 23.5L14 18.8L4.5 23.5L14 2.5Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
