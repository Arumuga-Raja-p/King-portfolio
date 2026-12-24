"use client"

import dynamic from "next/dynamic"

// The portfolio app is client-only (GSAP, Lenis, Framer Motion, Three.js).
// Loaded without server-side rendering so the build's static prerender stays
// safe and all browser-only animations run on the client.
const ClientApp = dynamic(() => import("@/components/ClientApp"), {
  ssr: false,
  loading: () => null,
})

export default function Page() {
  return <ClientApp />
}
