import { useEffect, useRef, useState } from 'react'

type ParallaxOptions = {
  speed?: number
  maxPx?: number
}

export function useParallax<T extends HTMLElement = HTMLElement>(
  { speed = 0.25, maxPx = 140 }: ParallaxOptions = {},
) {
  const ref = useRef<T | null>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const vh = window.innerHeight || 1
        // progresso aproximado da seção no viewport
        const progress = (rect.top + rect.height * 0.2) / vh
        const raw = (0.5 - progress) * (maxPx * 2) * speed
        const clamped = Math.max(-maxPx, Math.min(maxPx, raw))
        setOffset(clamped)
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [maxPx, speed])

  return { ref, offset } as const
}

