'use client'

import { useEffect, useRef, useState } from 'react'
import { StatCounter } from '@/components/ui/StatCounter'
import { meta } from '@/data/data'

export function StatsBar() {
  const ref = useRef<HTMLDivElement>(null)
  const [animate, setAnimate] = useState(false)

  // Trigger count-up when the bar scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      aria-label="Key achievements"
      className="
        relative
        border-y border-border
        bg-surface
        overflow-hidden
      "
    >
      {/* Subtle top glow line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan/20 to-transparent" />

      {/* Ticker tape header */}
      <div className="border-b border-border bg-[#0D0D14] py-1.5 overflow-hidden">
        <TickerTape />
      </div>

      {/* Stats grid */}
      <div className="max-w-content mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border">
          {meta.stats.map((stat, i) => (
            <StatCounter
              key={stat.label}
              stat={stat}
              delay={i * 120}
              animate={animate}
            />
          ))}
        </div>
      </div>

      {/* Subtle bottom glow line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  )
}

// ─── Ticker Tape ──────────────────────────────────────────────────────────────
const TICKER_ITEMS = [
  { label: 'Man Group',  value: 'SWE Intern',       accent: 'cyan'  },
  { label: 'Ancova CM',  value: 'Quant Research',    accent: 'amber' },
  { label: 'Bristol',    value: 'First Class',       accent: 'green' },
  { label: 'OpenMP',     value: 'SIMD · HPC',        accent: 'cyan'  },
  { label: 'LSTM',       value: 'Cross-asset alpha', accent: 'amber' },
  { label: 'Docker',     value: 'K8s · Redis · RQ',  accent: 'green' },
  { label: 'Encode LDN', value: '2nd Place',         accent: 'amber' },
  { label: 'FastAPI',    value: 'Low-latency infra', accent: 'cyan'  },
]

const ACCENT_COLORS: Record<string, string> = {
  cyan:  'text-cyan',
  amber: 'text-amber',
  green: 'text-green',
}

function TickerTape() {
  // Duplicate for seamless loop
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <div className="flex overflow-hidden">
      <div
        className="flex items-center gap-0 whitespace-nowrap will-change-transform"
        style={{ animation: 'ticker 28s linear infinite' }}
      >
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-3 px-6">
            <span
              className={`font-mono text-[10px] font-600 tracking-widest uppercase ${
                ACCENT_COLORS[item.accent] ?? 'text-cyan'
              }`}
            >
              {item.label}
            </span>
            <span className="text-text-dim font-mono text-[10px]">·</span>
            <span className="font-mono text-[10px] text-text-dim tracking-wide">
              {item.value}
            </span>
            <span className="text-border font-mono text-[10px] ml-3">|</span>
          </span>
        ))}
      </div>
    </div>
  )
}