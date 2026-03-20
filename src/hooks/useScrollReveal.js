import { useEffect, useRef } from 'react'

export function useScrollReveal(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px', ...options }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}

export function useRevealGroup(count = 10) {
  const refs = useRef([])

  useEffect(() => {
    const observers = []
    refs.current.forEach((el, i) => {
      if (!el) return
      el.style.transitionDelay = `${i * 0.07}s`
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add('visible')
            obs.unobserve(el)
          }
        },
        { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  const setRef = (i) => (el) => { refs.current[i] = el }
  return setRef
}
