'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { SparklineWidget } from '@/components/ui/SparklineWidget'
import { meta } from '@/data/data'

// ─── Animated typing cursor for the tagline ───────────────────────────────────
function TaglineTyper({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    // Start after a short delay so the name fades in first
    const DELAY = 700
    let i = 0
    const timer = setTimeout(() => {
      const id = setInterval(() => {
        i++
        setDisplayed(text.slice(0, i))
        if (i >= text.length) {
          clearInterval(id)
          setDone(true)
        }
      }, 28)
      return () => clearInterval(id)
    }, DELAY)
    return () => clearTimeout(timer)
  }, [text])

  return (
    <span>
      {displayed}
      {!done && (
        <span
          className="inline-block w-[2px] h-[0.85em] bg-cyan ml-[2px] align-middle"
          style={{ animation: 'blink 0.8s step-end infinite' }}
          aria-hidden="true"
        />
      )}
    </span>
  )
}

// ─── Background grid ──────────────────────────────────────────────────────────
function GridBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Subtle dot grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.035]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="dot-grid"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="1" fill="#00D4FF" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dot-grid)" />
      </svg>

      {/* Radial glow — left center */}
      <div
        className="absolute -left-32 top-1/3 w-[600px] h-[600px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)',
        }}
      />
      {/* Radial glow — right top */}
      <div
        className="absolute -right-32 top-0 w-[500px] h-[500px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(0,255,148,0.04) 0%, transparent 70%)',
        }}
      />
    </div>
  )
}

// ─── Component ────────────────────────────────────────────────────────────────
export function HeroSection() {
  const [visible, setVisible] = useState(false)

  // Trigger entrance after mount
  useEffect(() => {
    const id = setTimeout(() => setVisible(true), 60)
    return () => clearTimeout(id)
  }, [])

  const fadeStyle = (delayMs: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(18px)',
    transition: `opacity 0.7s ease ${delayMs}ms, transform 0.7s ease ${delayMs}ms`,
  })

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-var(--nav-height))] flex items-center"
    >
      <GridBackground />

      <div className="relative z-10 max-w-content mx-auto w-full px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-16 items-center">

          {/* ── Left: Content ──────────────────────────────────────── */}
          <div className="flex flex-col gap-6 max-w-[620px]">

            {/* Availability badge */}
            <div style={fadeStyle(0)}>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-green/25 bg-green/5">
                <span
                  className="w-[6px] h-[6px] rounded-full bg-green flex-shrink-0"
                  style={{
                    boxShadow: '0 0 6px #00FF94',
                    animation: 'blink 2s step-end infinite',
                  }}
                />
                <span className="font-mono text-[11px] text-green tracking-wider">
                  {meta.availability}
                </span>
              </span>
            </div>

            {/* Name */}
            <div style={fadeStyle(100)}>
              <h1 className="font-display font-800 text-[clamp(2.8rem,7vw,5.2rem)] leading-[1.0] tracking-[-0.03em]">
                <span className="text-text-primary">Egor</span>
                <br />
                <span className="gradient-text">Solomin</span>
              </h1>
            </div>

            {/* Tagline — typed */}
            <div style={fadeStyle(200)}>
              <p className="font-mono text-[clamp(0.9rem,2vw,1.1rem)] text-text-muted leading-relaxed">
                <TaglineTyper text={meta.tagline} />
              </p>
            </div>

            {/* Bio */}
            <div style={fadeStyle(300)}>
              <p className="font-sans text-[15px] text-text-muted leading-[1.75] max-w-[520px]">
                {meta.bio}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1" style={fadeStyle(400)}>
              {/* Primary */}
              <a
                href="#experience"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="
                  group flex items-center gap-2
                  px-6 py-3 rounded-md
                  bg-cyan/10 border border-cyan/40 text-cyan
                  font-sans text-[14px] font-500
                  hover:bg-cyan/15 hover:border-cyan/70
                  transition-all duration-200 no-underline
                "
              >
                View Work
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>

              {/* Secondary */}
              <a
                href={meta.cvUrl}
                download
                className="
                  flex items-center gap-2
                  px-6 py-3 rounded-md
                  border border-border text-text-muted
                  font-sans text-[14px] font-500
                  hover:border-text-dim hover:text-text-primary
                  transition-all duration-200 no-underline
                "
              >
                <span className="font-mono text-[12px]">↓</span>
                Download CV
              </a>

              {/* GitHub */}
              <a
                href={meta.github}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex items-center justify-center
                  w-[46px] h-[46px] rounded-md
                  border border-border text-text-dim
                  hover:border-text-dim hover:text-text-muted
                  transition-all duration-200 no-underline
                "
                aria-label="GitHub profile"
              >
                <GitHubIcon />
              </a>
            </div>

            {/* Tech stack preview */}
            <div className="flex flex-wrap gap-2 pt-2" style={fadeStyle(500)}>
              {['Python', 'C', 'C++', 'FastAPI', 'Redis', 'Docker', 'React', 'NumPy'].map((t) => (
                <span key={t} className="tech-pill">{t}</span>
              ))}
              <span className="tech-pill text-text-dim">+more</span>
            </div>
          </div>

          {/* ── Right: Sparkline Widget ─────────────────────────── */}
          <div
            className="hidden lg:flex justify-end"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.97)',
              transition: 'opacity 0.8s ease 500ms, transform 0.8s ease 500ms',
            }}
          >
            <SparklineWidget />
          </div>
        </div>

        {/* ── Scroll indicator ──────────────────────────────────── */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={fadeStyle(900)}
          aria-hidden="true"
        >
          <span className="font-mono text-[10px] text-text-dim tracking-widest uppercase">
            Scroll
          </span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-border to-transparent" />
        </div>
      </div>
    </section>
  )
}

// ─── GitHub SVG Icon ──────────────────────────────────────────────────────────
function GitHubIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}