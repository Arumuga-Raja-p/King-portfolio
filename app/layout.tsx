import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import "./globals.css"

const archivo = localFont({
  src: [
    {
      path: "./fonts/Archivo-Variable.woff2",
      weight: "600 900",
      style: "normal",
    },
  ],
  variable: "--font-archivo",
  display: "swap",
  fallback: ["Arial Black", "sans-serif"],
})

const dmSans = localFont({
  src: [
    {
      path: "./fonts/DMSans-Variable.woff2",
      weight: "400 700",
      style: "normal",
    },
  ],
  variable: "--font-dm-sans",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
})

const plexMono = localFont({
  src: [
    {
      path: "./fonts/IBMPlexMono-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/IBMPlexMono-500.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-plex-mono",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
})

const instrumentSerif = localFont({
  src: [
    {
      path: "./fonts/InstrumentSerif-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/InstrumentSerif-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument",
  display: "swap",
  fallback: ["Georgia", "serif"],
})

const title = "Arumuga Raja P — Full-Stack Developer"
const description =
  "Arumuga Raja P is a Full-Stack Developer building reliable, high-craft web products with Next.js, React, TypeScript, Node.js, PostgreSQL and Prisma."

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://arumugaraja.dev"),
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Arumuga Raja P",
    url: "https://arumugaraja.dev",
    images: [
      { url: "/profile.png", width: 1254, height: 1254, alt: "Arumuga Raja P" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/profile.png"],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#10120f",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${dmSans.variable} ${plexMono.variable} ${instrumentSerif.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
