'use client'

import { useEffect, useRef, useState } from 'react'

// ─── Fake market data ────────────────────────────────────────────────────────
// Designed to look like a realistic intraday equity/crypto chart
const PRICE_POINTS = [
  412, 418, 414, 422, 419, 427, 423, 431, 428, 435,
  432, 440, 437, 444, 441, 438, 445, 450, 447, 454,
  451, 458, 455, 462, 459, 466, 463, 471, 468, 475,
  472, 479, 476, 483, 480, 487, 484, 492, 489, 496,
]

const TICKERS = [
  { symbol: 'SPY',  price: '492.34', change: '+1.24%',  up: true  },
  { symbol: 'QQQ',  price: '418.07', change: '+1.87%',  up: true  },
  { symbol: 'BTC',  price: '67,420', change: '+3.12%',  up: true  },
  { symbol: 'VIX',  price: '13.42',  change: '-4.20%',  up: false },
  { symbol: 'GS',   price: '481.55', change: '+0.93%',  up: true  },
  { symbol: 'MS',   price: '102.88', change: '+0.61%',  up: true  },
]

// ─── Chart geometry helpers ───────────────────────────────────────────────────
const W = 360
const H = 140
const PAD = { top: 12, right: 12, bottom: 20, left: 36 }

function buildPath(points: number[]): { path: string; area: string } {
  const innerW = W - PAD.left - PAD.right
  const innerH = H - PAD.top - PAD.bottom
  const min = Math.min(...points)
  const max = Math.max(...points)
  const range = max - min || 1

  const coords = points.map((p, i) => ({
    x: PAD.left + (i / (points.length - 1)) * innerW,
    y: PAD.top + (1 - (p - min) / range) * innerH,
  }))

  // Smooth bezier curve
  let path = `M ${coords[0].x} ${coords[0].y}`
  for (let i = 1; i < coords.length; i++) {
    const prev = coords[i - 1]
    const curr = coords[i]
    const cpX = (prev.x + curr.x) / 2
    path += ` C ${cpX} ${prev.y} ${cpX} ${curr.y} ${curr.x} ${curr.y}`
  }

  const lastX = coords[coords.length - 1].x
  const lastY = coords[coords.length - 1].y
  const baseY = PAD.top + innerH

  const area =
    path +
    ` L ${lastX} ${baseY} L ${PAD.left} ${baseY} Z`

  return { path, area }
}

// ─── Component ────────────────────────────────────────────────────────────────
export function SparklineWidget() {
  const pathRef = useRef<SVGPathElement>(null)
  const [pathLength, setPathLength] = useState(0)
  const [drawn, setDrawn] = useState(false)
  const [tickerIndex, setTickerIndex] = useState(0)
  const [time, setTime] = useState('')

  const { path, area } = buildPath(PRICE_POINTS)
  const lastPrice = PRICE_POINTS[PRICE_POINTS.length - 1]
  const firstPrice = PRICE_POINTS[0]
  const pctChange = (((lastPrice - firstPrice) / firstPrice) * 100).toFixed(2)

  // Measure path length for draw animation
  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength())
      // Small delay then trigger draw
      setTimeout(() => setDrawn(true), 400)
    }
  }, [])

  // Cycle through tickers
  useEffect(() => {
    const id = setInterval(() => {
      setTickerIndex((i) => (i + 1) % TICKERS.length)
    }, 2200)
    return () => clearInterval(id)
  }, [])

  // Live clock
  useEffect(() => {
    const fmt = () => {
      const now = new Date()
      return now.toLocaleTimeString('en-GB', {
        hour: '2-digit', minute: '2-digit', second: '2-digit',
      })
    }
    setTime(fmt())
    const id = setInterval(() => setTime(fmt()), 1000)
    return () => clearInterval(id)
  }, [])

  const ticker = TICKERS[tickerIndex]

  return (
    <div
      className="
        relative w-full max-w-[420px]
        bg-surface border border-border rounded-xl
        overflow-hidden
        shadow-[0_0_40px_rgba(0,212,255,0.06),0_1px_3px_rgba(0,0,0,0.5)]
      "
      role="img"
      aria-label="Animated market data chart"
    >
      {/* ── Terminal header bar ─────────────────────────────────── */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-[#0D0D14]">
        {/* Traffic lights */}
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <span className="font-mono text-[11px] text-text-dim tracking-widest">
          MARKET_FEED.py
        </span>
        <span className="font-mono text-[11px] text-text-dim tabular-nums">
          {time}
        </span>
      </div>

      {/* ── Ticker cycling display ──────────────────────────────── */}
      <div className="flex items-center justify-between px-4 pt-3 pb-1">
        <div className="flex items-center gap-2">
          {/* Live dot */}
          <span
            className="w-[6px] h-[6px] rounded-full bg-green"
            style={{
              boxShadow: '0 0 6px #00FF94',
              animation: 'blink 2s step-end infinite',
            }}
          />
          <span className="font-mono text-[11px] text-text-dim tracking-widest uppercase">
            LIVE
          </span>
        </div>
        <div
          key={tickerIndex}
          className="flex items-center gap-3"
          style={{ animation: 'fade-in 0.3s ease forwards' }}
        >
          <span className="font-mono text-[13px] font-600 text-text-primary tracking-wider">
            {ticker.symbol}
          </span>
          <span className="font-mono text-[13px] text-text-muted tabular-nums">
            {ticker.price}
          </span>
          <span
            className={`font-mono text-[12px] tabular-nums ${
              ticker.up ? 'text-green' : 'text-red-400'
            }`}
          >
            {ticker.change}
          </span>
        </div>
      </div>

      {/* ── SVG Chart ───────────────────────────────────────────── */}
      <div className="px-2 py-1">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          style={{ height: H }}
          aria-hidden="true"
        >
          <defs>
            {/* Gradient fill under the line */}
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#00D4FF" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#00D4FF" stopOpacity="0"    />
            </linearGradient>
            {/* Glow filter on the line */}
            <filter id="lineGlow" x="-10%" y="-50%" width="120%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Clip path for reveal animation */}
            <clipPath id="chartClip">
              <rect
                x={PAD.left}
                y={0}
                width={W - PAD.left - PAD.right}
                height={H}
              />
            </clipPath>
          </defs>

          {/* Y-axis grid lines */}
          {[0.2, 0.5, 0.8].map((t) => {
            const y = PAD.top + t * (H - PAD.top - PAD.bottom)
            return (
              <line
                key={t}
                x1={PAD.left}
                y1={y}
                x2={W - PAD.right}
                y2={y}
                stroke="#1E1E2E"
                strokeWidth="1"
              />
            )
          })}

          {/* Area fill */}
          <path
            d={area}
            fill="url(#chartGrad)"
            clipPath="url(#chartClip)"
            style={{
              opacity: drawn ? 1 : 0,
              transition: 'opacity 1s ease 0.8s',
            }}
          />

          {/* Main price line */}
          <path
            ref={pathRef}
            d={path}
            fill="none"
            stroke="#00D4FF"
            strokeWidth="1.5"
            filter="url(#lineGlow)"
            clipPath="url(#chartClip)"
            style={{
              strokeDasharray: pathLength || 2000,
              strokeDashoffset: drawn ? 0 : (pathLength || 2000),
              transition: 'stroke-dashoffset 1.4s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          />

          {/* Current price dot */}
          {drawn && (
            <>
              <circle
                cx={W - PAD.right}
                cy={PAD.top + (1 - (lastPrice - Math.min(...PRICE_POINTS)) / (Math.max(...PRICE_POINTS) - Math.min(...PRICE_POINTS))) * (H - PAD.top - PAD.bottom)}
                r="3.5"
                fill="#00D4FF"
                style={{ filter: 'drop-shadow(0 0 4px #00D4FF)' }}
              />
              {/* Pulsing ring */}
              <circle
                cx={W - PAD.right}
                cy={PAD.top + (1 - (lastPrice - Math.min(...PRICE_POINTS)) / (Math.max(...PRICE_POINTS) - Math.min(...PRICE_POINTS))) * (H - PAD.top - PAD.bottom)}
                r="7"
                fill="none"
                stroke="#00D4FF"
                strokeWidth="1"
                opacity="0.3"
                style={{ animation: 'blink 2s ease infinite' }}
              />
            </>
          )}
        </svg>
      </div>

      {/* ── Bottom stats row ─────────────────────────────────────── */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-[#0D0D14]">
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] text-text-dim">SESSION</span>
          <span className="font-mono text-[11px] text-green">
            +{pctChange}%
          </span>
        </div>
        <div className="font-mono text-[10px] text-text-dim tracking-wider">
          40 BARS · 1D
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] text-text-dim">VOL</span>
          <span className="font-mono text-[11px] text-text-muted">2.4M</span>
        </div>
      </div>

      {/* ── Corner accent lines ──────────────────────────────────── */}
      <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan/30 rounded-tl-xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cyan/30 rounded-tr-xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-cyan/10 rounded-bl-xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-cyan/10 rounded-br-xl pointer-events-none" />
    </div>
  )
}