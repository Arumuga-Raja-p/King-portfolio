import type { ReactNode } from "react"

type LogoDef = {
  label: string
  bg: string
  fg: string
  ring?: boolean
  icon?: ReactNode
}

const ReactAtom = (
  <svg viewBox="0 0 24 24" className="h-[72%] w-[72%]" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
    <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
    <ellipse cx="12" cy="12" rx="9.5" ry="3.9" />
    <ellipse cx="12" cy="12" rx="9.5" ry="3.9" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="9.5" ry="3.9" transform="rotate(120 12 12)" />
  </svg>
)

const TailwindWave = (
  <svg viewBox="0 0 24 24" className="h-[72%] w-[72%]" fill="currentColor" aria-hidden="true">
    <path d="M12 5.5c-2.8 0-4.55 1.4-5.25 4.2 1.05-1.4 2.28-1.92 3.68-1.57.8.2 1.37.78 2 1.42.99 1.02 2.2 2.2 4.57 2.2 2.8 0 4.55-1.4 5.25-4.2-1.05 1.4-2.28 1.92-3.68 1.57-.8-.2-1.37-.78-2-1.42C15.58 6.68 14.37 5.5 12 5.5ZM6.75 11.85c-2.8 0-4.55 1.4-5.25 4.2 1.05-1.4 2.28-1.92 3.68-1.57.8.2 1.37.78 2 1.42.99 1.02 2.2 2.2 4.57 2.2 2.8 0 4.55-1.4 5.25-4.2-1.05 1.4-2.28 1.92-3.68 1.57-.8-.2-1.37-.78-2-1.42-.99-1.02-2.2-2.2-4.57-2.2Z" />
  </svg>
)

const LOGOS: Record<string, LogoDef> = {
  react: { label: "", bg: "#0b1f2a", fg: "#61dafb", icon: ReactAtom, ring: true },
  next: { label: "N", bg: "#0a0a0a", fg: "#ffffff", ring: true },
  ts: { label: "TS", bg: "#3178c6", fg: "#ffffff" },
  js: { label: "JS", bg: "#f7df1e", fg: "#0a0a0a" },
  tailwind: { label: "", bg: "#0f2a33", fg: "#38bdf8", icon: TailwindWave, ring: true },
  node: { label: "JS", bg: "#3c873a", fg: "#f0fff0" },
  express: { label: "ex", bg: "#e9edf2", fg: "#0a0a0a" },
  postgres: { label: "Pg", bg: "#336791", fg: "#ffffff" },
  supabase: { label: "Sb", bg: "#3ecf8e", fg: "#06281a" },
  prisma: { label: "Pr", bg: "#1b2a4a", fg: "#a5b4fc", ring: true },
  mongo: { label: "M", bg: "#10aa50", fg: "#ffffff" },
  redux: { label: "Rx", bg: "#764abc", fg: "#ffffff" },
  razorpay: { label: "Rz", bg: "#0b1c3f", fg: "#6aa7ff", ring: true },
  sanity: { label: "S", bg: "#f36458", fg: "#ffffff" },
  directus: { label: "D", bg: "#6644ff", fg: "#ffffff" },
  git: { label: "G", bg: "#f05032", fg: "#ffffff" },
  mui: { label: "MU", bg: "#007fff", fg: "#ffffff" },
  api: { label: "{}", bg: "#0f766e", fg: "#ccfbf1" },
}

export default function TechLogo({
  name,
  className = "h-6 w-6 text-[9px]",
}: {
  name: string
  className?: string
}) {
  const def =
    LOGOS[name] ?? {
      label: name.slice(0, 2).toUpperCase(),
      bg: "#334155",
      fg: "#ffffff",
    }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-md font-mono font-semibold leading-none ${
        def.ring ? "ring-1 ring-inset ring-white/20" : ""
      } ${className}`}
      style={{ backgroundColor: def.bg, color: def.fg }}
    >
      {def.icon ?? def.label}
    </span>
  )
}
