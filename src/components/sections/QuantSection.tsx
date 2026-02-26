'use client'

import { useEffect, useRef, useState } from 'react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SkillsRadar } from '@/components/ui/SkillsRadar'

// ─── Quant credential card ────────────────────────────────────────────────────
interface CredentialProps {
  rank: string
  title: string
  date: string
  bullets: string[]
  accent: 'cyan' | 'amber' | 'green'
  delay: number
  visible: boolean
}

const ACCENT = {
  cyan:  { badge: 'bg-cyan/8 border-cyan/20 text-cyan',   dot: 'bg-cyan'  },
  amber: { badge: 'bg-amber/8 border-amber/20 text-amber', dot: 'bg-amber' },
  green: { badge: 'bg-green/8 border-green/20 text-green', dot: 'bg-green' },
}

function CredentialCard({ rank, title, date, bullets, accent, delay, visible }: CredentialProps) {
  const a = ACCENT[accent]
  return (
    <div
      className="card p-5"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
      }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <span className={`inline-block px-2.5 py-0.5 rounded border font-mono text-[11px] tracking-wide mb-2 ${a.badge}`}>
            {rank}
          </span>
          <h4 className="font-display font-700 text-[14px] text-text-primary leading-snug">
            {title}
          </h4>
        </div>
        <span className="font-mono text-[11px] text-text-dim whitespace-nowrap mt-1">{date}</span>
      </div>

      <ul className="flex flex-col gap-2" role="list">
        {bullets.map((b, i) => (
          <li key={i} className="flex gap-2.5 font-sans text-[13px] text-text-muted leading-relaxed">
            <span className={`flex-shrink-0 mt-[8px] w-[4px] h-[4px] rounded-full ${a.dot} opacity-60`} aria-hidden="true" />
            {b}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ─── Quant tool strip ────────────────────────────────────────────────────────
const QUANT_TOOLS = [
  { group: 'Languages',   items: ['Python', 'SQL', 'C++'] },
  { group: 'ML / Stats',  items: ['scikit-learn', 'TensorFlow', 'PyMC', 'statsmodels'] },
  { group: 'Data',        items: ['NumPy', 'Pandas', 'Polars'] },
  { group: 'Methods',     items: ['Time-Series', 'Regression', 'SVM', 'LSTM', 'Bayesian'] },
]

// ─── Section ─────────────────────────────────────────────────────────────────
export function QuantSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const credentials = [
    {
      rank: '2nd Place',
      title: 'Encode London — DeFi Data Analysis',
      date: 'Oct 2024',
      accent: 'amber' as const,
      bullets: [
        'Analysed on-chain DEX swap data; extracted flow patterns and statistical anomalies.',
        'Applied regression modelling and time-series analysis to identify transaction behaviours.',
        'Ranked 2nd among all competing teams for depth of analysis and modelling robustness.',
      ],
    },
    {
      rank: '#1 Intern',
      title: 'Ancova Capital — Cross-Asset Signal Research',
      date: 'Jul–Sep 2023',
      accent: 'cyan' as const,
      bullets: [
        'Identified statistically significant cross-asset relationships across multiple exchanges.',
        'Findings adopted directly by the fund co-founder for live strategy improvements.',
      ],
    },
    {
      rank: 'Gold + Silver',
      title: 'Mathematics Olympiads (Russia)',
      date: '2021–2022',
      accent: 'green' as const,
      bullets: [
        '1st place Gold & Silver medals in university-hosted high school olympiads.',
        'Combinatorics, number theory, and proof-based competition mathematics.',
      ],
    },
  ]

  return (
    <section
      id="quant"
      className="relative py-24 border-t border-border"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 50% 100%, rgba(0,212,255,0.03) 0%, transparent 60%)',
        }}
      />

      <div ref={ref} className="relative z-10 max-w-content mx-auto px-6">
        <SectionHeader
          index="03"
          title="Quant Research"
          subtitle="Statistical modelling, ML pipelines, and market microstructure — applied in production environments."
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 items-start">

          {/* ── Left: Radar chart ──────────────────────────────── */}
          <div
            className="card p-6"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.6s ease 0ms, transform 0.6s ease 0ms',
            }}
          >
            <p className="section-eyebrow mb-1">// SKILL MATRIX</p>
            <h3 className="font-display font-700 text-[1.1rem] text-text-primary mb-6">
              Quantitative Competencies
            </h3>
            <SkillsRadar />
          </div>

          {/* ── Right: Credentials + tools ─────────────────────── */}
          <div className="flex flex-col gap-4">
            {credentials.map((c, i) => (
              <CredentialCard
                key={c.title}
                {...c}
                delay={i * 100 + 100}
                visible={visible}
              />
            ))}

            {/* Quant tool strip */}
            <div
              className="card p-5 mt-1"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transition: `opacity 0.55s ease ${credentials.length * 100 + 100}ms, transform 0.55s ease ${credentials.length * 100 + 100}ms`,
              }}
            >
              <p className="section-eyebrow mb-3">// TOOLING</p>
              <div className="flex flex-col gap-3">
                {QUANT_TOOLS.map(({ group, items }) => (
                  <div key={group} className="flex items-start gap-3">
                    <span className="font-mono text-[10px] text-text-dim w-20 flex-shrink-0 pt-[3px] tracking-wide">
                      {group}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {items.map((item) => (
                        <span key={item} className="tech-pill">{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}