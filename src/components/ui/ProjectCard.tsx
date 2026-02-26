'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import type { ProjectItem, SectorTag } from '@/data/data'

// ─── Sector tag colour map ────────────────────────────────────────────────────
const SECTOR_CLASS: Record<SectorTag, string> = {
  'Quant Research':    'sector-tag sector-tag-quant',
  'HFT / Low-Latency': 'sector-tag sector-tag-hft',
  'Systems / HPC':     'sector-tag sector-tag-systems',
  'AI / ML':           'sector-tag sector-tag-ai',
  'Infrastructure':    'sector-tag sector-tag-infra',
  'DeFi / Blockchain': 'sector-tag sector-tag-defi',
  'Full-Stack':        'sector-tag sector-tag-fullstack',
}

interface ProjectCardProps {
  item: ProjectItem
  index: number
  /** Featured cards render taller with a larger title and extra accent */
  featured?: boolean
}

export function ProjectCard({ item, index, featured = false }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const delay = index * 100

  return (
    <div
      ref={ref}
      className="relative group"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {/*
       * ── Stretched-link pattern ──────────────────────────────────────────
       * The <Link> is absolutely positioned and covers the entire card at z-0.
       * All interactive child elements (GitHub/live <a> tags) sit at z-10
       * so they capture clicks before the card link does.
       * This avoids nested <a> tags entirely — valid HTML, no hydration error.
       */}
      <div className="
        relative card h-full overflow-hidden
        hover:shadow-glow-cyan hover:border-cyan/20
        transition-all duration-300
      ">
        {/* The invisible full-card link */}
        <Link
          href={`/projects/${item.slug}`}
          className="absolute inset-0 z-0"
          aria-label={`View case study: ${item.title}`}
        />

        {/* Card content — all sits above the stretched link */}
        <article className={`relative z-10 flex flex-col h-full ${featured ? 'p-7 md:p-8' : 'p-6'}`}>

          {/* ── Top row: sector tags + icon links ─────────────── */}
          <div className="flex items-start justify-between gap-3 mb-5">
            <div className="flex flex-wrap gap-1.5">
              {item.sector.map((s) => (
                <span key={s} className={SECTOR_CLASS[s]}>{s}</span>
              ))}
            </div>

            {/* Icon links — z-10 so they sit above the stretched card link */}
            <div className="relative z-10 flex items-center gap-2 flex-shrink-0">
              {item.githubUrl && (
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-dim hover:text-cyan transition-colors"
                  aria-label={`${item.title} GitHub repository`}
                >
                  <GitHubIcon size={15} />
                </a>
              )}
              {item.liveUrl && (
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-dim hover:text-cyan transition-colors"
                  aria-label={`${item.title} live demo`}
                >
                  <ExternalIcon size={14} />
                </a>
              )}
            </div>
          </div>

          {/* ── Title ─────────────────────────────────────────── */}
          <h3
            className={`
              font-display font-700 tracking-tight text-text-primary leading-tight
              group-hover:text-cyan transition-colors duration-200 mb-2
              ${featured ? 'text-[1.45rem]' : 'text-[1.15rem]'}
            `}
          >
            {item.title}
          </h3>

          {/* ── Subtitle ──────────────────────────────────────── */}
          <p className="font-mono text-[11px] text-text-dim tracking-wide mb-4">
            {item.subtitle}
          </p>

          {/* ── Description ───────────────────────────────────── */}
          <p className={`font-sans text-text-muted leading-relaxed flex-1 ${featured ? 'text-[14.5px]' : 'text-[13.5px]'}`}>
            {item.description}
          </p>

          {/* ── Impact badge ──────────────────────────────────── */}
          <div className="mt-5 mb-4">
            <span className="impact-badge">⚡ {item.impact}</span>
          </div>

          {/* ── Tech stack pills ──────────────────────────────── */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {item.techStack.map((t) => (
              <span key={t} className="tech-pill">{t}</span>
            ))}
          </div>

          {/* ── Footer CTA ────────────────────────────────────── */}
          <div className="flex items-center gap-2 pt-4 border-t border-border font-mono text-[12px] text-text-dim group-hover:text-cyan transition-colors duration-200">
            View case study
            <span className="transition-transform duration-200 group-hover:translate-x-1.5">→</span>
          </div>
        </article>
      </div>
    </div>
  )
}

// ─── Icons ────────────────────────────────────────────────────────────────────
function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function ExternalIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2.5 2.5H9.5V9.5M9.5 2.5L2.5 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}