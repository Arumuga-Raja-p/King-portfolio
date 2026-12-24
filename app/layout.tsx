import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import "./globals.css"

const instrumentSerif = localFont({
  src: [
    {
      path: "./fonts/InstrumentSerif-Italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/InstrumentSerif-Regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-instrument",
  display: "swap",
  fallback: ["Georgia", "serif"],
})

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

const title = "Arumuga Raja — Full-Stack Developer"
const description =
  "Portfolio of Arumuga Raja P — Full-Stack Developer crafting striking, modern web applications with Next.js, React, TypeScript, Node.js, PostgreSQL, Prisma, and Supabase."

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Arumuga Raja P",
    images: [{ url: "/profile.png", width: 1254, height: 1254, alt: "Arumuga Raja P" }],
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
  themeColor: "#0C0C0C",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${archivo.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
