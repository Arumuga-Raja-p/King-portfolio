"use client"

import React, { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Check, Copy, FileText, Github, Linkedin, Mail, Phone, Send, X } from "lucide-react"
import { USER } from "@/lib/portfolio-data"

type ContactModalProps = {
  isOpen: boolean
  onClose: () => void
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [copied, setCopied] = useState<"email" | "phone" | null>(null)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    if (isOpen) {
      document.addEventListener("keydown", onKeyDown)
      document.body.style.overflow = "hidden"
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = ""
    }
  }, [isOpen, onClose])

  const copyValue = async (val: string, key: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(val)
      setCopied(key)
      setTimeout(() => setCopied(null), 1800)
    } catch {
      // Fallback ignored
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`)
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`)
    window.location.href = `mailto:${USER.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => {
      setSent(false)
      setName("")
      setEmail("")
      setMessage("")
    }, 2500)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-[32px] border border-[#D7E2EA]/30 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="absolute top-5 right-5 rounded-full border border-[#D7E2EA]/20 p-2 text-[#D7E2EA]/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight mb-1">
              Get in touch
            </h3>
            <p className="text-sm font-light text-[#D7E2EA]/70 mb-6">
              {USER.name} — {USER.title} · {USER.location}
            </p>

            {/* Quick copy links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              <button
                type="button"
                onClick={() => copyValue(USER.email, "email")}
                className="flex items-center justify-between gap-2 rounded-2xl border border-[#D7E2EA]/20 px-4 py-3 text-left text-xs hover:bg-white/5 transition-colors"
              >
                <span className="flex items-center gap-2 truncate">
                  <Mail className="w-4 h-4 shrink-0 text-[#BBCCD7]" />
                  <span className="truncate">{USER.email}</span>
                </span>
                {copied === "email" ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#D7E2EA]/50 shrink-0" />
                )}
              </button>

              <button
                type="button"
                onClick={() => copyValue(USER.phone, "phone")}
                className="flex items-center justify-between gap-2 rounded-2xl border border-[#D7E2EA]/20 px-4 py-3 text-left text-xs hover:bg-white/5 transition-colors"
              >
                <span className="flex items-center gap-2 truncate">
                  <Phone className="w-4 h-4 shrink-0 text-[#BBCCD7]" />
                  <span className="truncate">{USER.phone}</span>
                </span>
                {copied === "phone" ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#D7E2EA]/50 shrink-0" />
                )}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.03] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:outline-none focus:border-[#BBCCD7]"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.03] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:outline-none focus:border-[#BBCCD7]"
              />
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or role..."
                className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.03] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:outline-none focus:border-[#BBCCD7] resize-none"
              />
              <button
                type="submit"
                style={{
                  background:
                    "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
                  boxShadow:
                    "0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset",
                  outline: "2px solid #FFFFFF",
                  outlineOffset: "-3px",
                }}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 text-xs sm:text-sm font-medium uppercase tracking-widest text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {sent ? (
                  <>
                    <Check className="w-4 h-4" />
                    Opening Mail Client
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-widest text-[#D7E2EA]/70">
              <div className="flex items-center gap-4">
                <a
                  href={USER.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </a>
                <a
                  href={USER.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
              </div>
              <a
                href={USER.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                Resume PDF
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
