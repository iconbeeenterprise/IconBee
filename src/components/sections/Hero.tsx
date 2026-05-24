'use client'

import { useEffect, useRef } from 'react'
import { motion, Variants } from 'framer-motion'
import Button from '@/components/ui/Button'
import SectionLabel from '@/components/ui/SectionLabel'

// Cinematic text stagger
const TITLE_WORDS = ['Pure.', 'Raw.', 'Himalayan.']

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
}

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 60, rotateX: -20 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Ambient particle system — floating honey particles
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: {
      x: number; y: number; size: number; speedX: number; speedY: number; opacity: number
    }[] = Array.from({ length: 30 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 3 + 1,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: -Math.random() * 0.4 - 0.1,
      opacity: Math.random() * 0.4 + 0.1,
    }))

    let animId: number

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(200, 144, 26, ${p.opacity})`
        ctx.fill()

        p.x += p.speedX
        p.y += p.speedY

        if (p.y < -10) {
          p.y = canvas.height + 10
          p.x = Math.random() * canvas.width
        }
      })

      animId = requestAnimationFrame(draw)
    }

    draw()

    const onResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[var(--obsidian)]">

      {/* Ambient radial glow — honey warmth from center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 70%, rgba(200,144,26,0.07) 0%, transparent 70%)',
        }}
      />

      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        aria-hidden
      />

      {/* Horizontal thin rule — top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--zinc-mute)] to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-6xl">

        {/* Section label */}
        <motion.div
          variants={fadeUp}
          custom={0.2}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <SectionLabel>Pure Himalayan Honey — Est. 2024</SectionLabel>
        </motion.div>

        {/* Main headline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-8"
          style={{ perspective: '1000px' }}
        >
          {TITLE_WORDS.map((word) => (
            <motion.h1
              key={word}
              variants={wordVariants}
              className="font-display text-[clamp(4rem,12vw,10rem)] font-light leading-none tracking-tight text-[var(--text-primary)] honey-glow"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {word}
            </motion.h1>
          ))}
        </motion.div>

        {/* Subheadline */}
        <motion.p
          variants={fadeUp}
          custom={0.9}
          initial="hidden"
          animate="visible"
          className="max-w-xl text-[var(--text-secondary)] font-body font-light text-lg md:text-xl leading-relaxed mb-12"
        >
          Harvested at altitude. Tested by batch. Trusted by those who know
          the difference between real honey and everything else.
        </motion.p>

        {/* CTA Row */}
        <motion.div
          variants={fadeUp}
          custom={1.1}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Button href="/products" variant="primary" size="lg">
            Explore Collection
          </Button>
          <Button href="/story" variant="ghost" size="lg">
            Our Story
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        variants={fadeUp}
        custom={1.6}
        initial="hidden"
        animate="visible"
      >
        <span className="text-xs font-body tracking-[0.2em] text-[var(--text-muted)] uppercase">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[var(--honey-gold)] to-transparent" />
      </motion.div>

      {/* Bottom fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[var(--obsidian)] pointer-events-none" />
    </section>
  )
}