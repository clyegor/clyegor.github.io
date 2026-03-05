'use client'

import { SectionHeader } from '@/components/ui/SectionHeader'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { projects } from '@/data/data'

export function ProjectsSection() {
  const systemsProjects = projects.filter((p) => p.category === 'systems-hpc')
  const mathProjects    = projects.filter((p) => p.category === 'applied-ai-quant')

  return (
    <section id="projects" className="relative py-24 border-t border-border">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 55% 45% at 100% 40%, rgba(0,255,148,0.025) 0%, transparent 60%)' }}
      />

      <div className="relative z-10 max-w-[1120px] mx-auto px-8 sm:px-12">
        <SectionHeader
          index="02"
          title="Projects"
          subtitle="High-performance systems and applied AI — built for correctness, speed, and scale."
        />

        {/* ── Systems & HPC ──────────────────────────────────────── */}
        <div className="mb-14">
          <p className="text-xl md:text-2xl font-bold uppercase tracking-[0.2em] text-cyan border-b border-neutral-800 pb-4 mb-8 mt-12">// SYSTEMS &amp; HPC</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {systemsProjects.map((item, i) => (
              <ProjectCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>

        {/* ── Applied Math & Data ────────────────────────────────── */}
        <div>
          <p className="text-xl md:text-2xl font-bold uppercase tracking-[0.2em] text-cyan border-b border-neutral-800 pb-4 mb-8 mt-12">// APPLIED AI &amp; QUANT</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mathProjects.map((item, i) => (
              <ProjectCard key={item.id} item={item} index={systemsProjects.length + i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
