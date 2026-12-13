import React, { useLayoutEffect, useRef } from 'react'

const easeOut = 'cubic-bezier(0.23, 1, 0.32, 1)'

// Fades content in the first time it enters the viewport. Children marked data-reveal animate one after another.
// Content already on screen plays on load. Nothing is hidden for reduced motion, without JavaScript, or in the prerendered HTML.
export function Reveal({ children, className = '', as: Element = 'section', ...rest }) {
  const section = useRef(null)
  useLayoutEffect(() => {
    const node = section.current
    if (!node || !('IntersectionObserver' in window) || !node.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const found = node.querySelectorAll('[data-reveal]')
    const targets = found.length ? [...found] : [node]
    const play = (target, delay) => {
      const from = target.dataset.reveal === 'scale' ? 'scale(.97)' : target.dataset.reveal === 'right' ? 'translateX(-18px)' : 'translateY(18px)'
      target.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }],
        { duration: 650, delay, easing: easeOut, fill: 'backwards' })
      target.style.opacity = ''
    }

    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry, index) => {
        observer.unobserve(entry.target)
        play(entry.target, Math.min(index, 6) * 80)
      })
    }, { rootMargin: '0px 0px -8% 0px' })

    // Hide only what starts below the fold, before the first paint, so nothing flashes before animating in.
    targets.forEach((target) => {
      if (target.getBoundingClientRect().top > window.innerHeight * 0.92) target.style.opacity = '0'
      observer.observe(target)
    })
    return () => {
      observer.disconnect()
      targets.forEach((target) => { target.style.opacity = '' })
    }
  }, [])
  return <Element ref={section} className={className} {...rest}>{children}</Element>
}
