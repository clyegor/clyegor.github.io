'use client'

import { useEffect, useRef, useState } from 'react'
import { SectionHeader } from '@/components/ui/SectionHeader'

// ─── Methods applied matrix ───────────────────────────────────────────────────
// Each entry: what method, where it was applied. Honest — no fake scores.
const METHODS = [
  {
    category: 'Time-Series',
    items: ['Rolling statistics', 'Lag features', 'Walk-forward validation'],
    where: 'Ancova Capital',
    accent: 'cyan',
  },
  {
    category: 'Modelling',
    items: ['Regression', 'SVM', 'LSTM', 'Feature engineering'],
    where: 'Ancova Capital',
    accent: 'cyan',
  },
  {
    category: 'Statistical',
    items: ['Hypothesis testing', 'Correlation analysis', 'Significance testing'],
    where: 'Ancova Capital · Encode London',
    accent: 'amber',
  },
  {
    category: 'DeFi / On-chain',
    items: ['Swap flow analysis', 'Address clustering', 'Volume imbalance features'],
    where: 'Encode London',
    accent: 'amber',
  },
  {
    category: 'Data Pipelines',
    items: ['Multi-exchange ingestion', 'Normalisation', 'Error handling & retries'],
    where: 'Ancova Capital · Man Group',
    accent: 'green',
  },
  {
    category: 'Infrastructure',
    items: ['Redis/RQ queues', 'Docker · Kubernetes', 'FastAPI · MySQL'],
    where: 'Man Group',
    accent: 'green',
  },
]

const ACCENT_COLORS = {
  cyan:  { where: 'text-cyan/60', dot: 'bg-cyan' },
  amber: { where: 'text-amber/60', dot: 'bg-amber' },
  green: { where: 'text-green/60', dot: 'bg-green' },
}

// ─── Credential card ──────────────────────────────────────────────────────────
interface CredentialProps {
  rank: string
  title: string
  date: string
  bullets: string[]
  accent: 'cyan' | 'amber' | 'green'
  delay: number
  visible: boolean
}

function CredentialCard({ rank, title, date, bullets, accent, delay, visible }: CredentialProps) {
  const colors = {
    cyan:  { badge: 'bg-cyan/8 border-cyan/25 text-cyan' },
    amber: { badge: 'bg-amber/8 border-amber/25 text-amber' },
    green: { badge: 'bg-green/8 border-green/25 text-green' },
  }

  return (
    <div
      className="card p-6 md:p-7"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
      }}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <span className={`inline-block px-2.5 py-1 rounded border font-mono text-[11px] tracking-wide mb-3 ${colors[accent].badge}`}>
            {rank}
          </span>
          <h4 className="font-display font-700 text-[1.05rem] text-text-primary leading-snug">
            {title}
          </h4>
        </div>
        <span className="font-mono text-[12px] text-text-dim whitespace-nowrap mt-1 flex-shrink-0">{date}</span>
      </div>

      <ul className="flex flex-col gap-3" role="list">
        {bullets.map((b, i) => (
          <li key={i} className="flex gap-3 font-sans text-base text-text-muted leading-relaxed">
            <span className="flex-shrink-0 mt-[10px] w-[4px] h-[4px] rounded-full bg-text-dim" aria-hidden="true" />
            {b}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────
export function QuantSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.08 }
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
      title: 'Man Group — Software Engineering',
      date: 'Jun–Sep 2025',
      accent: 'cyan' as const,
      bullets: [
        'Ranked #1 intern across all Man Group technology interns based on manager evaluations.',
        'Shipped a production automation platform (FastAPI · Redis/RQ · K8s) end-to-end in 3 months.',
        'React dashboard adopted by quant researchers within weeks of release.',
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
    <section id="quant" className="relative py-24 border-t border-border">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 50% 60% at 50% 100%, rgba(0,212,255,0.03) 0%, transparent 60%)' }}
      />

      <div ref={ref} className="relative z-10 max-w-[1120px] mx-auto px-8 sm:px-12">
        <SectionHeader
          index="03"
          title="Quant Research"
          subtitle="Statistical modelling, ML pipelines, and market data engineering — applied across hedge fund and hackathon environments."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* ── Left: Methods matrix ───────────────────────── */}
          <div
            className="card p-7 md:p-8"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.6s ease 0ms, transform 0.6s ease 0ms',
            }}
          >
            <p className="section-eyebrow mb-1">// METHODS APPLIED</p>
            <h3 className="font-display font-700 text-[1.15rem] text-text-primary mb-7">
              What I've actually worked with
            </h3>

            <div className="flex flex-col gap-6">
              {METHODS.map(({ category, items, where, accent }) => {
                const color = ACCENT_COLORS[accent as keyof typeof ACCENT_COLORS]
                return (
                  <div key={category}>
                    {/* Category label + where applied */}
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="font-mono text-xs text-text-dim tracking-widest uppercase">
                        {category}
                      </span>
                      <span className={`font-mono text-[11px] ${color.where}`}>
                        {where}
                      </span>
                    </div>
                    {/* Items as pills */}
                    <div className="flex flex-wrap gap-2">
                      {items.map((item) => (
                        <span key={item} className="tech-pill">{item}</span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* ── Right: Credentials ─────────────────────────── */}
          <div className="flex flex-col gap-5">
            {credentials.map((c, i) => (
              <CredentialCard
                key={c.title}
                {...c}
                delay={i * 100 + 80}
                visible={visible}
              />
            ))}

            {/* Tooling strip */}
            <div
              className="card p-6"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transition: `opacity 0.55s ease ${credentials.length * 100 + 80}ms, transform 0.55s ease ${credentials.length * 100 + 80}ms`,
              }}
            >
              <p className="section-eyebrow mb-4">// TOOLING</p>
              <div className="flex flex-col gap-4">
                {[
                  { group: 'Languages',  items: ['Python', 'SQL', 'C++'] },
                  { group: 'ML / Stats', items: ['scikit-learn', 'TensorFlow', 'PyMC', 'statsmodels'] },
                  { group: 'Data',       items: ['NumPy', 'Pandas', 'Polars'] },
                ].map(({ group, items }) => (
                  <div key={group} className="flex items-start gap-4">
                    <span className="font-mono text-xs text-text-dim w-20 flex-shrink-0 pt-[3px]">{group}</span>
                    <div className="flex flex-wrap gap-2">
                      {items.map((item) => <span key={item} className="tech-pill">{item}</span>)}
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