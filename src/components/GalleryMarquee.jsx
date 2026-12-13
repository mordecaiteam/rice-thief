import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { gallery } from '../data/gallery'

// Each set repeats the items so one set is wider than a large desktop screen. Copies are hidden from screen readers.
const repeats = 2

// Silent looping clip. It loads and plays only while on screen, and shows its poster until then or if it fails.
function LoopVideo({ item }) {
  const video = useRef(null)

  useEffect(() => {
    const element = video.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!element.getAttribute('src')) element.src = item.src
        element.play().catch(() => {})
      } else if (!element.paused) element.pause()
    }, { rootMargin: '200px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [item.src])

  return <video ref={video} muted loop playsInline preload="none" poster={item.poster} aria-hidden="true" tabIndex={-1}
    onError={(event) => { event.currentTarget.removeAttribute('src'); event.currentTarget.load() }} />
}

function Row({ items, reverse }) {
  const set = Array.from({ length: repeats }, () => items).flat()
  return <div className="marquee-row" data-reverse={reverse || undefined}>
    <div className="marquee-track">
      {[0, 1].map((copy) => <ul key={copy} className="marquee-set" aria-hidden={copy === 1 || undefined}>
        {set.map((item, index) => {
          const hidden = copy === 1 || index >= items.length
          const isVideo = item.type === 'video'
          return <li key={index} className="media-frame marquee-tile" data-loading={isVideo ? 'Loading video' : 'Loading image'}
            style={{ aspectRatio: `${item.width} / ${item.height}` }} role={isVideo && !hidden ? 'img' : undefined} aria-label={isVideo && !hidden ? item.alt : undefined}>
            {isVideo ? <LoopVideo item={item} /> : <img src={item.src} alt={hidden ? '' : item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />}
          </li>
        })}
      </ul>)}
    </div>
  </div>
}

export function GalleryMarquee() {
  const half = Math.ceil(gallery.length / 2)
  return <section className="section gallery-strip" aria-labelledby="gallery-strip-heading">
    <div className="wrap section-head gallery-strip-head">
      <h2 id="gallery-strip-heading">Seriously mouthwatering</h2>
      <Link className="button secondary" to="/gallery" target="_blank" rel="noopener">See Full Gallery <ArrowRight aria-hidden="true" /></Link>
    </div>
    <Row items={gallery.slice(0, half)} />
    <Row items={gallery.slice(half)} reverse />
  </section>
}
