// ─────────────────────────────────────────────────────────────
// src/components/InfoRow.jsx
//
// A label + value row used in the Skills section.
// Extracted from Skills.jsx so it can be reused elsewhere.
// ─────────────────────────────────────────────────────────────

const InfoRow = ({ label, value }) => {
  return (
    <div className="grid grid-cols-[75px_1fr] gap-4 sm:grid-cols-[95px_1fr]">
      <span className="pt-1 font-inter font-bold text-[12px] tracking-wider text-[#4a81c2]">
        {label}
      </span>
      <span className="font-inter text-sm font-bold opacity-90 leading-relaxed tracking-wider sm:text-base">
        {value}
      </span>
    </div>
  )
}

export default InfoRow
