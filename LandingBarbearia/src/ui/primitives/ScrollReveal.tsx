import type { PropsWithChildren } from 'react'
import { useInView } from '../../hooks/useInView'

type ScrollRevealProps = PropsWithChildren<{
  /** Atraso em ms para efeito em cascata */
  delay?: number
  /** Classe extra no wrapper */
  className?: string
  /** Tag do elemento (section, div, etc.) */
  as?: 'section' | 'div' | 'article'
}>

const baseTransition = 'transition-all duration-700 ease-out'
const hiddenClasses = 'opacity-0 translate-y-8'
const visibleClasses = 'opacity-100 translate-y-0'

export default function ScrollReveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: ScrollRevealProps) {
  const { ref, inView } = useInView<HTMLElement>({ rootMargin: '0px 0px -8% 0px', threshold: 0.1 })

  return (
    <Tag
      ref={ref}
      className={`${baseTransition} ${inView ? visibleClasses : hiddenClasses} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}
