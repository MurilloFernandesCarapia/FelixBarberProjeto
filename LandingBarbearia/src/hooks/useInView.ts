import { useEffect, useMemo, useRef, useState } from 'react'

type UseInViewOptions = {
  rootMargin?: string
  threshold?: number
  once?: boolean
}

export function useInView<T extends Element>({
  rootMargin = '0px 0px -10% 0px',
  threshold = 0.12,
  once = true,
}: UseInViewOptions = {}) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  const options = useMemo(
    () => ({ root: null as Element | null, rootMargin, threshold }),
    [rootMargin, threshold],
  )

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        if (once) observer.disconnect()
      } else if (!once) {
        setInView(false)
      }
    }, options)

    observer.observe(el)
    return () => observer.disconnect()
  }, [options, once])

  return { ref, inView } as const
}

