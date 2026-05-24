interface SectionLabelProps {
  children: React.ReactNode
  className?: string
}

export default function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return (
    <p
      className={`
        inline-flex items-center gap-3
        uppercase tracking-[0.25em] text-xs
        text-[var(--honey-gold)]
        font-body font-medium
        before:content-[''] before:w-6 before:h-px before:bg-[var(--honey-gold)]
        ${className}
      `}
    >
      {children}
    </p>
  )
}