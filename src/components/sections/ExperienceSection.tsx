'use client'

import { useEffect, useRef, useState } from 'react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ExperienceCard } from '@/components/ui/ExperienceCard'
import { experience } from '@/data/data'

export function ExperienceSection() {
  const lineRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const [lineHeight, setLineHeight] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current
      if (!section) return
      const rect = section.getBoundingClientRect()
      const windowH = window.innerHeight
      const progress = Math.min(Math.max((windowH - rect.top) / (rect.height + windowH), 0), 1)
      setLineHeight(progress * 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="relative py-24">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 60% 40% at 0% 50%, rgba(0,212,255,0.025) 0%, transparent 60%)' }}
      />

      <div className="relative z-10 max-w-[1120px] mx-auto px-8 sm:px-12">
        <SectionHeader
          index="01"
          title="Experience"
          subtitle="Three internships across hedge fund SWE, quantitative research, and AI — based in London."
        />

        <div className="relative">
          {/* Static spine */}
          <div className="absolute left-[10px] top-0 w-[1px] bg-border pointer-events-none" style={{ height: '100%' }} aria-hidden="true" />
          {/* Animated fill */}
          <div
            ref={lineRef}
            className="absolute left-[10px] top-0 w-[1px] pointer-events-none"
            style={{
              height: `${lineHeight}%`,
              background: 'linear-gradient(to bottom, #00D4FF 0%, rgba(0,212,255,0.3) 80%, transparent 100%)',
            }}
            aria-hidden="true"
          />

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