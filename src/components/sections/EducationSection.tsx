'use client'

import { useEffect, useRef, useState } from 'react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { GradesChart } from '@/components/ui/GradesChart'
import { education } from '@/data/data'

export function EducationSection() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const edu = education[0]

  const fadeIn = (delay: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
  })

  return (
    <section
      id="education"
      ref={ref}
      className="relative py-24 border-t border-border"
    >
      {/* Subtle glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 40% 50% at 100% 80%, rgba(0,255,148,0.025) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-content mx-auto px-6">
        <SectionHeader
          index="04"
          title="Education"
          subtitle="University of Bristol — First Class, exiting after 3rd year."
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-8 items-start">

          {/* ── Left: Degree card ──────────────────────────────── */}
          <div style={fadeIn(0)} className="flex flex-col gap-4">
            <div className="card p-6">
              {/* Classification badge */}
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded border border-green/25 bg-green/5 mb-4">
                <span
                  className="w-[5px] h-[5px] rounded-full bg-green flex-shrink-0"
                  style={{ boxShadow: '0 0 5px #00FF94' }}
                />
                <span className="font-mono text-[11px] text-green tracking-wider">
                  {edu.classification}
                </span>
              </span>

              {/* Institution */}
              <h3 className="font-display font-700 text-[1.2rem] text-text-primary leading-tight mb-1">
                <a
                  href={edu.institutionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan transition-colors no-underline"
                >
                  {edu.institution}
                </a>
              </h3>

              {/* Degree */}
              <p className="font-sans text-[14px] text-text-muted mb-4 leading-snug">
                {edu.degree}
              </p>

              {/* Period */}
              <p className="font-mono text-[12px] text-cyan/70 tracking-wide">
                {edu.period}
              </p>
            </div>

            {/* Highlights */}
            <div className="card p-5">
              <p className="section-eyebrow mb-3">// HIGHLIGHTS</p>
              <ul className="flex flex-col gap-2.5" role="list">
                {[
                  'Exiting after 3rd year of integrated MEng',
                  'First Class in all completed modules',
                  'HPC coursework: multi-threaded SIMD speedups in C',
                  'Programming in C, Java, Haskell, OCaml (all >75%)',
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 font-sans text-[13px] text-text-muted leading-relaxed">
                    <span className="flex-shrink-0 mt-[9px] w-[4px] h-[4px] rounded-full bg-cyan/40" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Right: Grades chart ────────────────────────────── */}
          <div style={fadeIn(150)} className="card p-6">
            <p className="section-eyebrow mb-1">// MODULE GRADES</p>
            <h3 className="font-display font-700 text-[1.1rem] text-text-primary mb-6">
              Coursework Performance
            </h3>
            <GradesChart />

            {/* Footer note */}
            <p className="font-mono text-[10px] text-text-dim mt-5 pt-4 border-t border-border">
              HPC module in progress — results pending · All other modules completed
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}