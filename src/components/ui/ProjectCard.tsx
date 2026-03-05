'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import type { ProjectItem } from '@/data/data'

interface ProjectCardProps {
  item: ProjectItem
  index: number
  featured?: boolean
}

export function ProjectCard({ item, index }: ProjectCardProps) {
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

  const delay = index * 100

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {/*
       * Stretched-link pattern — outer div is the card,
       * the <Link> covers it at z-0, interactive children are z-10.
       */}
      <div className="relative group bg-neutral-900/30 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-all duration-300 h-full">

        {/* Invisible full-card link */}
        <Link
          href={`/projects/${item.slug}`}
          className="absolute inset-0 z-0 rounded-xl"
          aria-label={`View case study: ${item.title}`}
        />

        <article className="relative z-10 flex flex-col h-full p-6 md:p-8 gap-4">

          {/* ── Sector eyebrow ───────────────────────────────── */}
          <p className="text-xs font-mono uppercase tracking-[0.15em] text-neutral-500">
            {item.sector[0]}
          </p>

          {/* ── Title + grade badge ───────────────────────────── */}
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="font-display font-700 text-[1.2rem] tracking-tight text-text-primary leading-tight group-hover:text-cyan transition-colors duration-200">
              {item.title}
            </h3>
            {item.mark && (
              <span className="impact-badge">
                ★ {item.mark}
              </span>
            )}
          </div>

          {/* ── Subtitle ─────────────────────────────────────── */}
          <p className="font-mono text-xs text-cyan/60 tracking-wide -mt-2">
            {item.subtitle}
          </p>

          {/* ── Description ──────────────────────────────────── */}
          <p className="font-sans text-sm text-neutral-400 leading-relaxed flex-1">
            {item.description}
          </p>

          {/* ── Impact badge ─────────────────────────────────── */}
          <div>
            <span className="impact-badge">⚡ {item.impact}</span>
          </div>

          {/* ── Footer CTA ───────────────────────────────────── */}
          <Link
            href={`/project/${item.slug}`}
            className="inline-flex items-center gap-2 font-mono text-sm tracking-wide text-text-dim hover:text-cyan transition-colors no-underline group/link"
          >
            View case study
            <span className="transition-transform duration-200 group-hover/link:translate-x-1">→</span>
          </Link>

        </article>
      </div>
    </div>
  )
}
