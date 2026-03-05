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
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.12 }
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
    <section id="education" ref={ref} className="relative py-24 border-t border-border">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 40% 50% at 100% 80%, rgba(0,255,148,0.025) 0%, transparent 60%)' }}
      />

      <div className="relative z-10 max-w-[1120px] mx-auto px-8 sm:px-12">
        <SectionHeader
          index="04"
          title="Education"
          subtitle="University of Bristol — First Class Average across all modules."
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-8 items-start">

          {/* ── Left: Degree card + highlights ──────────────── */}
          <div style={fadeIn(0)} className="flex flex-col gap-5">
            <div className="card p-7">

              <h3 className="font-display font-700 text-[1.25rem] text-text-primary leading-tight mb-2">
                <a href={edu.institutionUrl} target="_blank" rel="noopener noreferrer"
                  className="hover:text-cyan transition-colors no-underline">
                  {edu.institution}
                </a>
              </h3>

              <p className="font-sans text-[15px] text-text-muted mb-5 leading-snug">
                {edu.degree}
              </p>

              <p className="font-mono text-[13px] text-cyan/70 tracking-wide">
                {edu.period}
              </p>
            </div>

            <div className="card p-6 md:p-7">
              <p className="section-eyebrow mb-4">// HIGHLIGHTS</p>
              <ul className="flex flex-col gap-3.5" role="list">
                {[
                  'Overall First Class Average — exiting after 3rd year of integrated MEng',
                  'HPC coursework: SIMD vectorisation, OpenMP parallelism, and MPI distributed memory (C)',
                  'Applied AI & ML: Machine Learning (79%) and Artificial Intelligence (81%)',
                  'Mathematical foundations: Probability, Statistics, Linear Algebra, and Real Analysis',
                  'Multi-language: C, Java, Haskell, OCaml (all >75%)',
                ].map((item) => (
                  <li key={item} className="flex gap-3.5 font-sans text-[14px] text-text-muted leading-relaxed">
                    <span className="flex-shrink-0 mt-[10px] w-[5px] h-[5px] rounded-full bg-cyan/40" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Right: Grades chart ──────────────────────────── */}
          <div style={fadeIn(150)} className="card p-7 md:p-8">
            <p className="section-eyebrow mb-1">// MODULE GRADES</p>
            <h3 className="font-display font-700 text-[1.1rem] text-text-primary mb-7">
              Coursework Performance
            </h3>
            <GradesChart />
          </div>
        </div>
      </div>
    </section>
  )
}
