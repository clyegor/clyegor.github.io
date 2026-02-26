'use client'

import { useEffect, useRef, useState } from 'react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ExperienceCard } from '@/components/ui/ExperienceCard'
import { experience } from '@/data/data'

export function ExperienceSection() {
  const lineRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const [lineHeight, setLineHeight] = useState(0)

  // Grow the timeline line as the user scrolls through the section
  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current
      const line = lineRef.current
      if (!section || !line) return

      const rect = section.getBoundingClientRect()
      const windowH = window.innerHeight

      // How far into the section we've scrolled, as a 0–1 fraction
      const progress = Math.min(
        Math.max((windowH - rect.top) / (rect.height + windowH), 0),
        1
      )
      setLineHeight(progress * 100)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // initial call
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24"
    >
      {/* Subtle section background pulse */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 0% 50%, rgba(0,212,255,0.025) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-content mx-auto px-6">
        <SectionHeader
          index="01"
          title="Experience"
          subtitle="Three internships across hedge fund SWE, quantitative research, and AI — in London and New York."
        />

        {/* ── Timeline container ─────────────────────────────────── */}
        <div className="relative">

          {/* The vertical spine line */}
          <div
            className="
              absolute left-[9px] top-0 w-[1px]
              bg-border
              pointer-events-none
            "
            style={{ height: '100%' }}
            aria-hidden="true"
          />
          {/* Animated fill overlay */}
          <div
            ref={lineRef}
            className="
              absolute left-[9px] top-0 w-[1px]
              pointer-events-none
              transition-none
            "
            style={{
              height: `${lineHeight}%`,
              background:
                'linear-gradient(to bottom, #00D4FF 0%, rgba(0,212,255,0.3) 80%, transparent 100%)',
            }}
            aria-hidden="true"
          />

          {/* Cards */}
          <div className="flex flex-col">
            {experience.map((item, i) => (
              <ExperienceCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}