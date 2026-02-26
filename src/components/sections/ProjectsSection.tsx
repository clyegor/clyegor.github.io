'use client'

import { SectionHeader } from '@/components/ui/SectionHeader'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { projects } from '@/data/data'

export function ProjectsSection() {
  const featured = projects.filter((p) => p.featured)
  const standard = projects.filter((p) => !p.featured)

  return (
    <section
      id="projects"
      className="relative py-24 border-t border-border"
    >
      {/* Subtle right-side glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 100% 40%, rgba(0,255,148,0.025) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-content mx-auto px-6">
        <SectionHeader
          index="02"
          title="Projects"
          subtitle="Systems, quant research, and AI — built for performance and correctness."
        />

        {/* ── Featured row ──────────────────────────────────────── */}
        {featured.length > 0 && (
          <div
            className={`
              grid gap-5 mb-5
              ${featured.length === 1
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-2'
              }
            `}
          >
            {featured.map((item, i) => (
              <ProjectCard
                key={item.id}
                item={item}
                index={i}
                featured
              />
            ))}

            {/* If only one featured project, fill the second column
                with a "quant skills" mini-panel */}
            {featured.length === 1 && (
              <QuantMiniPanel index={featured.length} />
            )}
          </div>
        )}

        {/* ── Standard grid ─────────────────────────────────────── */}
        {standard.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {standard.map((item, i) => (
              <ProjectCard
                key={item.id}
                item={item}
                index={featured.length + i}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

// ─── Quant mini-panel ─────────────────────────────────────────────────────────
// Fills the second featured column when there's only one featured project.
// Shows key quant competencies as a quick-scan list.
function QuantMiniPanel({ index }: { index: number }) {
  const items = [
    { label: 'Time-Series Analysis',    icon: '∿' },
    { label: 'Feature Engineering',     icon: '⊕' },
    { label: 'ML Modelling',            icon: '◈' },
    { label: 'Statistical Inference',   icon: 'Σ' },
    { label: 'Data Pipeline Design',    icon: '⟳' },
    { label: 'Low-Latency Systems',     icon: '⚡' },
  ]

  return (
    <div
      className="card p-7 flex flex-col justify-between"
      style={{
        opacity: 0,
        animation: `fade-up 0.6s ease ${index * 100 + 200}ms forwards`,
      }}
    >
      {/* Header */}
      <div>
        <p className="section-eyebrow mb-2">// CORE COMPETENCIES</p>
        <h3 className="font-display font-700 text-[1.2rem] text-text-primary mb-5">
          Quant &amp; Systems
        </h3>

        <ul className="flex flex-col gap-3" role="list">
          {items.map(({ label, icon }) => (
            <li key={label} className="flex items-center gap-3">
              <span
                className="
                  flex-shrink-0 w-6 h-6 rounded flex items-center justify-center
                  bg-cyan/8 border border-cyan/15
                  font-mono text-[12px] text-cyan
                "
                aria-hidden="true"
              >
                {icon}
              </span>
              <span className="font-sans text-[13.5px] text-text-muted">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <div className="mt-6 pt-5 border-t border-border">
        <p className="font-mono text-[11px] text-text-dim leading-relaxed">
          Python · NumPy · Pandas · scikit-learn · TensorFlow · PyMC
        </p>
      </div>
    </div>
  )
}