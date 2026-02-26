'use client'

import { useEffect, useRef, useState } from 'react'
import type { StatItem } from '@/data/data'

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Parses a display value like "#1", "2nd", "85%", "3" into
 * a prefix, numeric target, and suffix for animation.
 */
function parseValue(val: string): { prefix: string; num: number | null; suffix: string } {
  // "#1" → prefix="#", num=1, suffix=""
  // "85%" → prefix="", num=85, suffix="%"
  // "2nd" → prefix="", num=2, suffix="nd"
  // "3"   → prefix="", num=3, suffix=""
  const match = val.match(/^([^0-9]*)(\d+)([^0-9]*)$/)
  if (!match) return { prefix: '', num: null, suffix: val }
  return {
    prefix: match[1],
    num: parseInt(match[2], 10),
    suffix: match[3],
  }
}

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

// ─── Single Counter ───────────────────────────────────────────────────────────
interface StatCounterProps {
  stat: StatItem
  delay?: number // ms
  animate: boolean
}

export function StatCounter({ stat, delay = 0, animate }: StatCounterProps) {
  const { prefix, num, suffix } = parseValue(stat.value)
  const [current, setCurrent] = useState(0)
  const rafRef = useRef<number>(0)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!animate || startedRef.current || num === null) return
    startedRef.current = true

    const DURATION = 1200 // ms
    const startTime = performance.now() + delay

    const tick = (now: number) => {
      if (now < startTime) {
        rafRef.current = requestAnimationFrame(tick)
        return
      }
      const elapsed = now - startTime
      const progress = Math.min(elapsed / DURATION, 1)
      const eased = easeOutExpo(progress)
      setCurrent(Math.round(eased * (num ?? 0)))

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [animate, num, delay])

  const displayNum = num !== null ? current : null

  return (
    <div className="flex flex-col items-center text-center px-6 py-5 group">
      {/* The big number */}
      <div
        className="font-display font-800 text-[2.8rem] leading-none tracking-tight tabular-nums"
        style={{
          opacity: animate ? 1 : 0,
          transform: animate ? 'translateY(0)' : 'translateY(12px)',
          transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
        }}
      >
        {/* Prefix (e.g. "#") */}
        {prefix && (
          <span className="text-cyan font-mono text-[2rem]">{prefix}</span>
        )}
        {/* Animated number or raw string */}
        <span className="gradient-text">
          {displayNum !== null ? displayNum : stat.value}
        </span>
        {/* Suffix (e.g. "nd", "%") */}
        {suffix && (
          <span className="text-text-muted font-mono text-[1.6rem]">{suffix}</span>
        )}
      </div>

      {/* Label */}
      <p
        className="font-sans text-[13px] font-500 text-text-primary mt-1.5 leading-tight"
        style={{
          opacity: animate ? 1 : 0,
          transition: `opacity 0.5s ease ${delay + 100}ms`,
        }}
      >
        {stat.label}
      </p>

      {/* Sub-label */}
      <p
        className="font-mono text-[10px] text-text-dim mt-1 tracking-wide leading-tight"
        style={{
          opacity: animate ? 1 : 0,
          transition: `opacity 0.5s ease ${delay + 200}ms`,
        }}
      >
        {stat.sublabel}
      </p>
    </div>
  )
}