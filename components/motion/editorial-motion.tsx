'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode, type PointerEvent } from 'react'

type RevealProps = { children: ReactNode; className?: string; delay?: number; direction?: 'up' | 'left' | 'right' }

export function Reveal({ children, className = '', delay = 0, direction = 'up' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node || !('IntersectionObserver' in window)) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches || node.getBoundingClientRect().top < window.innerHeight) return
    node.dataset.motion = 'pending'
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.dataset.motion = 'visible'
        observer.disconnect()
      }
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0.04 })
    observer.observe(node)
    const reset = () => {
      if (preference.matches) {
        node.removeAttribute('data-motion')
        observer.disconnect()
      }
    }
    preference.addEventListener('change', reset)
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', reset)
      node.removeAttribute('data-motion')
    }
  }, [])

  return <div ref={ref} data-reveal={direction} className={className} style={{ '--drip-delay': `${delay}ms` } as CSSProperties}>{children}</div>
}

// Only the image plane tilts; the containing card and controls do not move.
export function DepthFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = (event.clientX - rect.left) / rect.width - .5
    const y = (event.clientY - rect.top) / rect.height - .5
    ref.current?.style.setProperty('--drip-rx', `${-y * 12}deg`)
    ref.current?.style.setProperty('--drip-ry', `${x * 12}deg`)
  }
  function reset() {
    ref.current?.style.removeProperty('--drip-rx')
    ref.current?.style.removeProperty('--drip-ry')
  }
  return (
    <div ref={ref} className={`drip-depth ${className}`} onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset}>
      <div className="drip-depth-plane">{children}</div>
    </div>
  )
}
