import type { MouseEvent } from 'react'
import { useMemo, useRef } from 'react'

type TiltOptions = {
  maxDeg?: number
  scale?: number
}

export function useTilt({ maxDeg = 7, scale = 1.02 }: TiltOptions = {}) {
  const ref = useRef<HTMLElement | null>(null)

  const handlers = useMemo(() => {
    let raf = 0

    const onMove = (e: MouseEvent) => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      const rx = (py - 0.5) * -2
      const ry = (px - 0.5) * 2

      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--tilt-rx', `${rx * maxDeg}deg`)
        el.style.setProperty('--tilt-ry', `${ry * maxDeg}deg`)
        el.style.setProperty('--tilt-scale', `${scale}`)
      })
    }

    const onLeave = () => {
      const el = ref.current
      if (!el) return
      cancelAnimationFrame(raf)
      el.style.setProperty('--tilt-rx', `0deg`)
      el.style.setProperty('--tilt-ry', `0deg`)
      el.style.setProperty('--tilt-scale', `1`)
    }

    return { onMouseMove: onMove, onMouseLeave: onLeave }
  }, [maxDeg, scale])

  return { ref, ...handlers } as const
}

