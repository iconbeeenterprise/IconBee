import FadeIn from '@/components/motion/FadeIn'

const TRUST_ITEMS = [
  { value: '100%', label: 'Raw & Unprocessed' },
  { value: 'Batch', label: 'Lab Tested' },
  { value: 'Direct', label: 'Hive to Home' },
  { value: '3800m', label: 'Harvest Altitude' },
  { value: 'Zero', label: 'Additives' },
]

export default function TrustBar() {
  return (
    <section className="relative bg-[var(--zinc-deep)] border-y border-[var(--zinc-mute)] py-10 overflow-hidden">
      <div className="rule absolute top-0 left-0 right-0" />
      <div
        className="flex items-center gap-0 max-w-none overflow-x-auto"
        style={{ padding: '0 var(--section-px)' }}
      >
        {TRUST_ITEMS.map((item, i) => (
          <FadeIn key={item.label} delay={i * 0.1} className="flex-shrink-0">
            <div className="flex items-center">
              <div className="px-10 text-center">
                <p className="font-display text-3xl font-medium text-[var(--honey-gold)]">
                  {item.value}
                </p>
                <p className="font-body text-xs tracking-[0.15em] text-[var(--text-secondary)] uppercase mt-1">
                  {item.label}
                </p>
              </div>
              {i < TRUST_ITEMS.length - 1 && (
                <div className="w-px h-10 bg-[var(--zinc-mute)]" />
              )}
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}