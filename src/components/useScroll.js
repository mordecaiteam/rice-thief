import { useEffect } from 'react'

// Calls update on scroll and resize, at most once per frame.
function onScrollFrame(update) {
  let frame = 0
  const run = () => { frame = 0; update() }
  const queue = () => { if (!frame) frame = requestAnimationFrame(run) }
  update()
  window.addEventListener('scroll', queue, { passive: true })
  window.addEventListener('resize', queue)
  return () => {
    window.removeEventListener('scroll', queue)
    window.removeEventListener('resize', queue)
    cancelAnimationFrame(frame)
  }
}

// As a list scrolls past a line on the screen, --progress goes from 0 to 1 and each [data-step] it reaches turns active.
// Reduced motion shows every step at once.
export function useScrollSteps(ref, line = .7) {
  useEffect(() => {
    const list = ref.current
    const steps = [...list.querySelectorAll('[data-step]')]
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      steps.forEach((step) => { step.dataset.active = 'true' })
      list.style.setProperty('--progress', 1)
      return
    }
    return onScrollFrame(() => {
      const at = innerHeight * line
      const box = list.getBoundingClientRect()
      list.style.setProperty('--progress', Math.min(1, Math.max(0, (at - box.top) / box.height)).toFixed(3))
      // offsetTop ignores the steps' own entrance transforms, so they can't flicker at the line.
      steps.forEach((step) => { step.dataset.active = String(box.top + step.offsetTop + 24 <= at) })
    })
  }, [ref, line])
}

// Cards that pin under the header while the next one slides over them. --cover is how far each card has been covered.
export function useCardStack(ref) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cards = [...ref.current.children]
    return onScrollFrame(() => {
      cards.forEach((card, index) => {
        const next = cards[index + 1]
        if (!next) return
        const gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top
        card.style.setProperty('--cover', Math.min(1, Math.max(0, 1 - gap / card.offsetHeight)).toFixed(3))
      })
    })
  }, [ref])
}
