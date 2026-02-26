'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { meta } from '@/data/data'

// ─── Nav Items ────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { label: 'Work',     id: 'experience', index: '01' },
  { label: 'Projects', id: 'projects',   index: '02' },
  { label: 'Quant',    id: 'quant',      index: '03' },
  { label: 'Contact',  id: 'contact',    index: '04' },
] as const

type SectionId = (typeof NAV_ITEMS)[number]['id']

// ─── Component ────────────────────────────────────────────────────────────────
export function Navbar() {
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  const [activeSection, setActiveSection] = useState<SectionId | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const observerRef = useRef<IntersectionObserver | null>(null)

  // ── Active section via IntersectionObserver ────────────────────────────────
  useEffect(() => {
    if (!isHomePage) return

    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Use a map to track which sections are currently visible
    const visibilityMap = new Map<string, number>()

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityMap.set(entry.target.id, entry.intersectionRatio)
        })
        // Pick the most visible section
        let maxRatio = 0
        let topSection: SectionId | null = null
        visibilityMap.forEach((ratio, id) => {
          if (ratio > maxRatio) {
            maxRatio = ratio
            topSection = id as SectionId
          }
        })
        if (topSection) setActiveSection(topSection)
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1.0],
      }
    )

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observerRef.current?.observe(el)
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observerRef.current?.disconnect()
    }
  }, [isHomePage])

  // ── Smooth scroll (home page) or route navigate ────────────────────────────
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      if (!isHomePage) return // Let Next.js Link handle routing
      e.preventDefault()
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        setMobileOpen(false)
      }
    },
    [isHomePage]
  )

  // ── Close mobile menu on route change ─────────────────────────────────────
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // ── Lock body scroll when mobile menu is open ──────────────────────────────
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`
          fixed top-0 left-0 right-0 z-50
          h-[var(--nav-height)]
          transition-all duration-300 ease-in-out
          ${scrolled
            ? 'bg-base/90 backdrop-blur-md border-b border-border shadow-[0_1px_0_rgba(30,30,46,0.8)]'
            : 'bg-transparent'
          }
        `}
      >
        {/* Thin cyan top accent line */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan/40 to-transparent" />

        <nav className="max-w-content mx-auto h-full px-6 flex items-center justify-between">

          {/* ── Logo ────────────────────────────────────────────────────── */}
          <Link
            href="/"
            className="group flex items-center gap-0 no-underline"
            aria-label="Egor Solomin — Home"
          >
            <span className="font-display font-800 text-[22px] tracking-tight text-text-primary group-hover:text-cyan transition-colors duration-200">
              ES
            </span>
            <span className="font-mono text-cyan text-[22px] leading-none">.</span>
            {/* Blinking cursor */}
            <span
              className="font-mono text-cyan/70 text-[18px] leading-none ml-[1px]"
              style={{ animation: 'blink 1.2s step-end infinite' }}
              aria-hidden="true"
            >
              _
            </span>
          </Link>

          {/* ── Desktop Nav ─────────────────────────────────────────────── */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {NAV_ITEMS.map(({ label, id, index }) => {
              const isActive = isHomePage && activeSection === id
              const href = isHomePage ? `#${id}` : `/#${id}`
              return (
                <li key={id}>
                  <a
                    href={href}
                    onClick={(e) => handleNavClick(e, id)}
                    className={`
                      relative flex items-center gap-1.5 px-4 py-2 rounded-md
                      font-sans text-[13px] font-medium
                      transition-all duration-200 cursor-pointer
                      group no-underline
                      ${isActive
                        ? 'text-cyan'
                        : 'text-text-muted hover:text-text-primary'
                      }
                    `}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {/* Index number */}
                    <span className={`
                      font-mono text-[10px] tracking-widest
                      transition-colors duration-200
                      ${isActive ? 'text-cyan/70' : 'text-text-dim group-hover:text-text-muted'}
                    `}>
                      {index}
                    </span>
                    {label}
                    {/* Active underline */}
                    <span className={`
                      absolute bottom-0 left-4 right-4 h-[1px]
                      bg-cyan transition-all duration-200
                      ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-20'}
                    `} />
                  </a>
                </li>
              )
            })}

            {/* Download CV CTA */}
            <li className="ml-3">
              <a
                href={meta.cvUrl}
                download
                className="
                  flex items-center gap-2 px-4 py-2 rounded-md
                  font-mono text-[12px] tracking-wide
                  border border-cyan/30 text-cyan
                  hover:bg-cyan/8 hover:border-cyan/60
                  transition-all duration-200
                  no-underline
                "
              >
                <span aria-hidden="true">↓</span>
                CV
              </a>
            </li>
          </ul>

          {/* ── Mobile Menu Button ───────────────────────────────────────── */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] group"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <span className={`
              block w-5 h-[1.5px] bg-text-muted
              transition-all duration-300 origin-center
              ${mobileOpen ? 'rotate-45 translate-y-[6.5px]' : ''}
            `} />
            <span className={`
              block w-5 h-[1.5px] bg-text-muted
              transition-all duration-300
              ${mobileOpen ? 'opacity-0 scale-x-0' : ''}
            `} />
            <span className={`
              block w-5 h-[1.5px] bg-text-muted
              transition-all duration-300 origin-center
              ${mobileOpen ? '-rotate-45 -translate-y-[6.5px]' : ''}
            `} />
          </button>
        </nav>
      </header>

      {/* ── Mobile Drawer ─────────────────────────────────────────────────── */}
      <div
        className={`
          fixed inset-0 z-40 md:hidden
          transition-all duration-300
          ${mobileOpen ? 'visible' : 'invisible'}
        `}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop */}
        <div
          className={`
            absolute inset-0 bg-base/80 backdrop-blur-sm
            transition-opacity duration-300
            ${mobileOpen ? 'opacity-100' : 'opacity-0'}
          `}
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer panel */}
        <nav
          className={`
            absolute top-[var(--nav-height)] right-0 bottom-0 w-72
            bg-surface border-l border-border
            flex flex-col pt-8 px-6 gap-2
            transition-transform duration-300 ease-in-out
            ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}
          `}
        >
          {/* Thin top accent */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-cyan/40 to-transparent" />

          {NAV_ITEMS.map(({ label, id, index }) => {
            const isActive = isHomePage && activeSection === id
            const href = isHomePage ? `#${id}` : `/#${id}`
            return (
              <a
                key={id}
                href={href}
                onClick={(e) => handleNavClick(e, id)}
                className={`
                  flex items-center gap-3 px-3 py-3 rounded-md
                  no-underline transition-all duration-200
                  ${isActive
                    ? 'bg-cyan/8 text-cyan'
                    : 'text-text-muted hover:text-text-primary hover:bg-surface'
                  }
                `}
              >
                <span className="font-mono text-[11px] tracking-widest text-text-dim w-6">
                  {index}
                </span>
                <span className="font-sans text-[15px] font-medium">{label}</span>
              </a>
            )
          })}

          <div className="mt-auto mb-8 pt-6 border-t border-border">
            <a
              href={meta.cvUrl}
              download
              className="
                flex items-center justify-center gap-2 w-full py-3 rounded-md
                font-mono text-[12px] tracking-wide
                border border-cyan/30 text-cyan
                hover:bg-cyan/8 transition-all duration-200 no-underline
              "
            >
              <span>↓</span> Download CV
            </a>
            <p className="font-mono text-[11px] text-text-dim text-center mt-4">
              {meta.availability}
            </p>
          </div>
        </nav>
      </div>
    </>
  )
}