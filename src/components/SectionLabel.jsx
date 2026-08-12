// ─────────────────────────────────────────────────────────────
// src/components/SectionLabel.jsx
//
// The small numbered top-label that appears in each section.
// e.g. "01 — About"
// ─────────────────────────────────────────────────────────────

const SectionLabel = ({ number, title, className = '' }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="font-space-mono text-xs tracking-[0.25em] text-[#5288c5]">
        {number}
      </span>
      <span className="h-px w-6 bg-[#5288c5]/40" />
      <span className="font-space-mono text-xs tracking-[0.25em] text-[#5288c5] uppercase">
        {title}
      </span>
    </div>
  )
}

export default SectionLabel
