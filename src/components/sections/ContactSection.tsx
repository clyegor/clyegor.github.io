'use client'

import { useEffect, useRef, useState } from 'react'
import { meta } from '@/data/data'
import { SectionHeader } from '@/components/ui/SectionHeader'

export function ContactSection() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const fadeIn = (delay: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
  })

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-32 border-t border-border overflow-hidden"
    >
      {/* Background: large faint monogram */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <span
          className="font-display font-800 text-[30vw] leading-none text-text-primary"
          style={{ opacity: 0.015, letterSpacing: '-0.05em' }}
        >
          ES
        </span>
      </div>

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 50% 100%, rgba(0,212,255,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1120px] mx-auto px-8 sm:px-12">

        {/* ── Left-aligned section header (matches all other sections) ── */}
        <SectionHeader
          index="05"
          title="Contact"
        />

        <div className="max-w-[640px] mx-auto flex flex-col items-center text-center gap-10">

          {/* ── Email CTA ─────────────────────────────────────── */}
          <div style={fadeIn(0)}>
            <a
              href={`mailto:${meta.email}`}
              className="text-2xl md:text-4xl font-medium tracking-tight text-white hover:text-blue-400 transition-colors no-underline"
              aria-label={`Send email to ${meta.email}`}
            >
              {meta.email}
            </a>
          </div>

          {/* ── Divider ──────────────────────────────────────── */}
          <div style={fadeIn(240)} className="w-full hr-fade" />

          {/* ── Social links ─────────────────────────────────── */}
          <div style={fadeIn(300)} className="flex flex-wrap items-center justify-center gap-8">
            <a
              href={meta.github}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-2
                font-mono text-xs text-text-dim tracking-wide
                hover:text-cyan transition-colors no-underline group
              "
              aria-label="GitHub profile"
            >
              <GitHubIcon />
              <span className="group-hover:text-cyan transition-colors">
                github.com/clyegor
              </span>
            </a>

            {meta.linkedin && (
              <a
                href={meta.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex items-center gap-2
                  font-mono text-[12px] text-text-dim tracking-wide
                  hover:text-cyan transition-colors no-underline
                "
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon />
                LinkedIn
              </a>
            )}

            <a
              href={meta.cvUrl}
              download
              className="
                flex items-center gap-2
                font-mono text-xs text-text-dim tracking-wide
                hover:text-cyan transition-colors no-underline
              "
              aria-label="Download CV"
            >
              <span className="text-[10px]">↓</span>
              Download CV
            </a>
          </div>

          {/* ── Footer stamp ─────────────────────────────────── */}
          <div style={fadeIn(380)}>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
              Egor Solomin · Bristol, UK · {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Icons ────────────────────────────────────────────────────────────────────
function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}