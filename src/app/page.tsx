import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import TrustBar from '@/components/sections/TrustBar'

export default function Home() {
  return (
    <main className="bg-[var(--obsidian)] text-[var(--text-primary)] overflow-hidden">
      <Navbar />
      <Hero />
      <TrustBar />
      {/* Sections added in Phase 2+ */}
    </main>
  )
}