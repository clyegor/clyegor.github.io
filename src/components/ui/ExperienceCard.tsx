'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import type { ExperienceItem, SectorTag } from '@/data/data'

// ─── Sector tag color map ─────────────────────────────────────────────────────
const SECTOR_CLASS: Record<SectorTag, string> = {
  'Quant Research':   'sector-tag sector-tag-quant',
  'HFT / Low-Latency':'sector-tag sector-tag-hft',
  'Systems / HPC':    'sector-tag sector-tag-systems',
  'AI / ML':          'sector-tag sector-tag-ai',
  'Infrastructure':   'sector-tag sector-tag-infra',
  'DeFi / Blockchain':'sector-tag sector-tag-defi',
  'Full-Stack':       'sector-tag sector-tag-fullstack',
}

interface ExperienceCardProps {
  item: ExperienceItem
  /** Index in the list — drives stagger delay */
  index: number
}

export function ExperienceCard({ item, index }: ExperienceCardProps) {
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
      { threshold: 0.12 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const delay = index * 80

  return (
    <div
      ref={ref}
      className="relative flex gap-6 md:gap-10"
    >
      {/* ── Timeline spine ──────────────────────────────────────── */}
      <div className="flex flex-col items-center flex-shrink-0 w-5">
        {/* Glowing dot */}
        <div
          className="
            relative z-10 w-[14px] h-[14px] rounded-full mt-[22px]
            border-2 border-cyan bg-base
            transition-all duration-500
            flex-shrink-0
          "
          style={{
            boxShadow: visible ? '0 0 10px rgba(0,212,255,0.5)' : 'none',
            borderColor: visible ? '#00D4FF' : '#1E1E2E',
            transition: `box-shadow 0.5s ease ${delay + 300}ms, border-color 0.5s ease ${delay + 300}ms`,
          }}
        />
      </div>

      {/* ── Card ────────────────────────────────────────────────── */}
      <div
        className="flex-1 pb-12"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateX(0)' : 'translateX(24px)',
          transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
        }}
      >
        <div className="card p-6 md:p-7 group hover:shadow-glow-cyan">

          {/* ── Card header ───────────────────────────────────── */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
            <div>
              {/* Company + role */}
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h3 className="font-display font-700 text-[1.15rem] text-text-primary leading-tight">
                  {item.company}
                </h3>
                {item.companyUrl && (
                  <a
                    href={item.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-dim hover:text-cyan transition-colors no-underline"
                    aria-label={`${item.company} website`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLinkIcon />
                  </a>
                )}
              </div>
              <p className="font-sans text-[14px] text-text-muted">
                {item.role}
              </p>
            </div>

            {/* Period + location */}
            <div className="flex flex-col items-start sm:items-end gap-1 flex-shrink-0">
              <span className="font-mono text-[12px] text-cyan/80 tracking-wide whitespace-nowrap">
                {item.period}
              </span>
              <span className="font-mono text-[11px] text-text-dim whitespace-nowrap">
                {item.location}
              </span>
            </div>
          </div>

          {/* ── Sector tags + impact badge ─────────────────────── */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {item.sector.map((s) => (
              <span key={s} className={SECTOR_CLASS[s]}>{s}</span>
            ))}
            {item.topAchievement && (
              <span className="impact-badge ml-1">
                ★ {item.topAchievement}
              </span>
            )}
          </div>

          {/* ── Highlights ────────────────────────────────────── */}
          <ul className="flex flex-col gap-2.5 mb-5" role="list">
            {item.highlights.map((h, i) => (
              <li
                key={i}
                className="flex gap-3 font-sans text-[14px] text-text-muted leading-relaxed"
              >
                {/* Bullet */}
                <span
                  className="flex-shrink-0 mt-[9px] w-[4px] h-[4px] rounded-full bg-cyan/40"
                  aria-hidden="true"
                />
                {h}
              </li>
            ))}
          </ul>

          {/* ── Tech stack pills ──────────────────────────────── */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {item.techStack.map((t) => (
              <span key={t} className="tech-pill">{t}</span>
            ))}
          </div>

          {/* ── CTA ───────────────────────────────────────────── */}
          <Link
            href={`/experience/${item.slug}`}
            className="
              inline-flex items-center gap-2
              font-mono text-[12px] tracking-wide text-text-dim
              hover:text-cyan transition-colors duration-200
              no-underline group/link
            "
          >
            View case study
            <span className="transition-transform duration-200 group-hover/link:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </div>
  )
}

// ─── External link icon ───────────────────────────────────────────────────────
function ExternalLinkIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2.5 2.5H9.5V9.5M9.5 2.5L2.5 9.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}