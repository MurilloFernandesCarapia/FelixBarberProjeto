import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant
  }
>

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition will-change-transform focus:outline-none focus:ring-2 focus:ring-[rgb(var(--gold))]/60'

const variants: Record<Variant, string> = {
  primary:
    'bg-[rgb(var(--gold))] text-black shadow-[0_18px_60px_rgba(76,166,118,0.28)] hover:shadow-[0_22px_70px_rgba(76,166,118,0.32)] hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.99]',
  secondary:
    'border border-white/15 bg-white/5 text-white hover:bg-white/10 hover:-translate-y-0.5 active:translate-y-0',
  ghost: 'text-white/80 hover:text-white hover:bg-white/5',
}

export default function Button({
  variant = 'primary',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={[base, variants[variant], className].filter(Boolean).join(' ')} {...props}>
      {children}
    </button>
  )
}

