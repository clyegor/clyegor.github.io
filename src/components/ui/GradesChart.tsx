'use client'

import { useEffect, useRef, useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Cell,
  ResponsiveContainer,
  Tooltip,
  type TooltipProps,
} from 'recharts'
import { education } from '@/data/data'

// ─── Custom tooltip ───────────────────────────────────────────────────────────
function CustomTooltip({ active, payload }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null
  const { name, grade } = payload[0].payload
  return (
    <div className="bg-surface border border-border rounded-md px-3 py-2 shadow-lg">
      <p className="font-sans text-[12px] text-text-muted mb-0.5">{name}</p>
      <p className="font-mono text-[14px] text-cyan font-600">{grade}%</p>
    </div>
  )
}

// ─── Colour per bar based on grade ────────────────────────────────────────────
function barColor(grade: number) {
  if (grade >= 85) return '#00D4FF' // cyan  — First / Distinction
  if (grade >= 70) return '#00FF94' // green — 2:1
  return '#F5A623'                  // amber — 2:2
}

export function GradesChart() {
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

  const courses = education[0].courses

  return (
    <div ref={ref} className="w-full">
      <ResponsiveContainer width="100%" height={courses.length * 44}>
        <BarChart
          data={courses}
          layout="vertical"
          margin={{ top: 0, right: 48, bottom: 0, left: 0 }}
          barSize={10}
        >
          <XAxis
            type="number"
            domain={[0, 100]}
            tick={{ fontFamily: 'var(--font-ibm-mono)', fontSize: 10, fill: '#3A3A50' }}
            tickLine={false}
            axisLine={{ stroke: '#1E1E2E' }}
            tickCount={6}
          />
          <YAxis
            type="category"
            dataKey="shortName"
            width={80}
            tick={{ fontFamily: 'var(--font-ibm-mono)', fontSize: 11, fill: '#5C6080' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: 'rgba(255,255,255,0.03)' }}
          />
          <Bar
            dataKey="grade"
            radius={[0, 3, 3, 0]}
            isAnimationActive={animate}
            animationDuration={900}
            animationEasing="ease-out"
            background={{ fill: '#1E1E2E', radius: 3 }}
          >
            {courses.map((c) => (
              <Cell key={c.name} fill={barColor(c.grade)} fillOpacity={0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex items-center gap-5 mt-3 ml-[80px]">
        {[
          { color: '#00D4FF', label: '≥85% First' },
          { color: '#00FF94', label: '≥70%  2:1' },
        ].map(({ color, label }) => (
          <span key={label} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
            <span className="font-mono text-[10px] text-text-dim">{label}</span>
          </span>
        ))}
      </div>
    </div>
  )
}