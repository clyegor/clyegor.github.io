'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import type { ExperienceItem, SectorTag } from '@/data/data'

const SECTOR_CLASS: Record<SectorTag, string> = {
  'Quant Research':    'sector-tag sector-tag-quant',
  'HFT / Low-Latency': 'sector-tag sector-tag-hft',
  'Systems / HPC':     'sector-tag sector-tag-systems',
  'AI / ML':           'sector-tag sector-tag-ai',
  'Infrastructure':    'sector-tag sector-tag-infra',
  'DeFi / Blockchain': 'sector-tag sector-tag-defi',
  'Full-Stack':        'sector-tag sector-tag-fullstack',
}

interface ExperienceCardProps {
  item: ExperienceItem
  index: number
}

export function ExperienceCard({ item, index }: ExperienceCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const delay = index * 80

  return (
    <div ref={ref} className="relative flex gap-8 md:gap-12">

      {/* ── Timeline spine ─────────────────────────────────────── */}
      <div className="flex flex-col items-center flex-shrink-0 w-5 pt-1">
        <div
          className="relative z-10 w-[14px] h-[14px] rounded-full mt-[26px] border-2 bg-base flex-shrink-0 transition-all duration-500"
          style={{
            borderColor: visible ? '#00D4FF' : '#1E1E2E',
            boxShadow: visible ? '0 0 10px rgba(0,212,255,0.5)' : 'none',
            transition: `box-shadow 0.5s ease ${delay + 300}ms, border-color 0.5s ease ${delay + 300}ms`,
          }}
        />
      </div>

      {/* ── Card ───────────────────────────────────────────────── */}
      <div
        className="flex-1 pb-14"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateX(0)' : 'translateX(24px)',
          transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
        }}
      >
        <div className="card p-7 md:p-9 hover:shadow-glow-cyan">

          {/* ── Header ───────────────────────────────────────── */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-5">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <h3 className="font-display font-700 text-[1.35rem] text-text-primary leading-tight">
                  {item.company}
                </h3>
                {item.companyUrl && (
                  <a
                    href={item.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-dim hover:text-cyan transition-colors"
                    aria-label={`${item.company} website`}
                  >
                    <ExternalLinkIcon />
                  </a>
                )}
              </div>
              <p className="font-sans text-base text-text-muted">
                {item.role}
              </p>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-1.5 flex-shrink-0">
              <span className="font-mono text-sm text-cyan/80 tracking-wide whitespace-nowrap">
                {item.period}
              </span>
              <span className="font-mono text-sm text-text-dim whitespace-nowrap">
                {item.location}
              </span>
            </div>
          </div>

          {/* ── Tags + impact ────────────────────────────────── */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {item.sector.map((s) => (
              <span key={s} className={SECTOR_CLASS[s]}>{s}</span>
            ))}
            {item.topAchievement && (
              <span className="impact-badge ml-auto sm:ml-1">
                ★ {item.topAchievement}
              </span>
            )}
          </div>

          {/* ── Highlights ───────────────────────────────────── */}
          <ul className="flex flex-col gap-4 mb-7" role="list">
            {item.highlights.map((h, i) => (
              <li key={i} className="flex gap-4 font-sans text-base text-text-muted leading-[1.75]">
                <span className="flex-shrink-0 mt-[11px] w-[5px] h-[5px] rounded-full bg-cyan/40" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>

          {/* ── Tech stack ───────────────────────────────────── */}
          <div className="flex flex-wrap gap-2 mb-7">
            {item.techStack.map((t) => (
              <span key={t} className="tech-pill">{t}</span>
            ))}
          </div>

          {/* ── CTA ──────────────────────────────────────────── */}
          <Link
            href={`/experience/${item.slug}`}
            className="inline-flex items-center gap-2 font-mono text-sm tracking-wide text-text-dim hover:text-cyan transition-colors no-underline group/link"
          >
            View case study
            <span className="transition-transform duration-200 group-hover/link:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

function ExternalLinkIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2.5 2.5H9.5V9.5M9.5 2.5L2.5 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}