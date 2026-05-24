import Link from 'next/link'
import { cva, type VariantProps } from 'class-variance-authority'

// npm install class-variance-authority

const button = cva(
  'inline-flex items-center justify-center gap-2 font-body font-medium transition-all duration-300 cursor-pointer',
  {
    variants: {
      variant: {
        primary: `
          bg-[var(--honey-gold)] text-[var(--obsidian)]
          px-8 py-4 rounded-full
          hover:bg-[var(--honey-light)] hover:scale-[1.02]
          active:scale-[0.98]
        `,
        ghost: `
          border border-[var(--zinc-mute)] text-[var(--text-primary)]
          px-8 py-4 rounded-full
          hover:border-[var(--honey-gold)] hover:text-[var(--honey-gold)]
          hover:bg-[rgba(200,144,26,0.05)]
        `,
        text: `
          text-[var(--honey-gold)] underline-offset-4
          hover:underline
          p-0
        `,
      },
      size: {
        sm: 'text-sm px-5 py-2.5',
        md: 'text-sm',
        lg: 'text-base px-10 py-5',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

interface ButtonProps extends VariantProps<typeof button> {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit'
}

export default function Button({
  children,
  href,
  onClick,
  variant,
  size,
  className = '',
  type = 'button',
}: ButtonProps) {
  const classes = button({ variant, size, className })

  if (href) {
    return <Link href={href} className={classes}>{children}</Link>
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}