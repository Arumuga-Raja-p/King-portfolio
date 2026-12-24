"use client"

import { useEffect, useState } from "react"
import type Lenis from "lenis"

declare global {
  interface Window {
    __lenis?: Lenis | null
  }
}

const LENIS_EVENT = "lenis:change"

export function notifyLenisChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(LENIS_EVENT))
  }
}

export function useLenis() {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    const sync = () => setLenis(window.__lenis ?? null)
    sync()
    window.addEventListener(LENIS_EVENT, sync)
    return () => window.removeEventListener(LENIS_EVENT, sync)
  }, [])

  return lenis
}

/**
 * Smoothly scroll to a section (e.g. "#work") or absolute Y position.
 * Uses Lenis when available, otherwise falls back to native smooth scroll.
 */
export function scrollTo(
  target: string | number,
  options: Parameters<Lenis["scrollTo"]>[1] = { offset: -64, duration: 1.1 }
) {
  const l = typeof window !== "undefined" ? window.__lenis : null
  if (l) {
    l.scrollTo(target, options)
    return
  }
  if (typeof target === "string") {
    const el = document.querySelector(target)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 64
      window.scrollTo({ top, behavior: "smooth" })
    }
  } else {
    window.scrollTo({ top: target, behavior: "smooth" })
  }
}
