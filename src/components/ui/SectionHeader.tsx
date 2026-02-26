// components/ui/SectionHeader.tsx
// Reusable "// 01. TITLE" section header.
// Used at the top of every major section.

interface SectionHeaderProps {
  index: string         // e.g. "01"
  title: string         // e.g. "Experience"
  subtitle?: string     // Optional one-liner below the title
}

export function SectionHeader({ index, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-14">
      {/* Eyebrow: "// 01." */}
      <p className="section-eyebrow mb-3">
        // {index}.
      </p>

      {/* Title */}
      <h2 className="font-display font-700 text-[clamp(2rem,4vw,3rem)] tracking-[-0.02em] text-text-primary leading-tight">
        {title}
      </h2>

      {/* Optional subtitle */}
      {subtitle && (
        <p className="font-sans text-[15px] text-text-muted mt-3 max-w-[480px] leading-relaxed">
          {subtitle}
        </p>
      )}

      {/* Ruled line */}
      <div className="mt-6 hr-fade" />
    </div>
  )
}