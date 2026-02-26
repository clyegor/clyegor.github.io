'use client'

import { useEffect, useRef, useState } from 'react'
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  type PolarAngleAxisProps,
} from 'recharts'
import { quantSkills } from '@/data/data'

// ─── Custom axis tick ─────────────────────────────────────────────────────────
function CustomTick(props: PolarAngleAxisProps & { x?: number; y?: number; textAnchor?: string; payload?: { value: string } }) {
  const { x = 0, y = 0, textAnchor, payload } = props
  if (!payload) return null

  // Break long labels at '/' for two-line display
  const parts = payload.value.includes('/')
    ? payload.value.split('/')
    : [payload.value]

  return (
    <text
      x={x}
      y={y}
      textAnchor={textAnchor}
      fill="#5C6080"
      fontFamily="var(--font-ibm-mono)"
      fontSize={10}
    >
      {parts.map((part, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : 13}>
          {part.trim()}
        </tspan>
      ))}
    </text>
  )
}

export function SkillsRadar() {
  const ref = useRef<HTMLDivElement>(null)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setAnimate(true); observer.disconnect() }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="w-full flex flex-col items-center">
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart
          data={quantSkills}
          margin={{ top: 16, right: 32, bottom: 16, left: 32 }}
        >
          <PolarGrid
            stroke="#1E1E2E"
            strokeWidth={1}
            gridType="polygon"
          />
          <PolarAngleAxis
            dataKey="category"
            tick={CustomTick as any}
            tickLine={false}
          />
          <Radar
            dataKey="level"
            stroke="#00D4FF"
            strokeWidth={1.5}
            fill="#00D4FF"
            fillOpacity={0.08}
            isAnimationActive={animate}
            animationDuration={1000}
            animationEasing="ease-out"
          />
        </RadarChart>
      </ResponsiveContainer>

      {/* Skill level list below the chart */}
      <div className="w-full grid grid-cols-1 gap-2 mt-1">
        {quantSkills.map(({ category, level }) => (
          <div key={category} className="flex items-center gap-3">
            <span className="font-sans text-[12px] text-text-muted w-[160px] flex-shrink-0 truncate">
              {category}
            </span>
            {/* Progress bar */}
            <div className="flex-1 h-[3px] bg-border rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: animate ? `${level}%` : '0%',
                  background: 'linear-gradient(to right, #00D4FF, #00FF94)',
                  transitionDelay: animate ? `${quantSkills.indexOf({ category, level } as any) * 60}ms` : '0ms',
                }}
              />
            </div>
            <span className="font-mono text-[11px] text-text-dim w-8 text-right tabular-nums">
              {level}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}