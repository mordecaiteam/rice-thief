import React, { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { Lightbox } from '../components/Lightbox'
import { PageHero } from '../components/PageHero'
import heroPhoto from '../assets/photos/platter-wide.webp'
import { Reveal } from '../components/Reveal'
import { gallery } from '../data/gallery'
import { instagram, instagramHandle } from '../data/business'
import { BrandIcon } from '../components/SiteFrame'
import { siInstagram } from 'simple-icons'

export function Gallery() {
  const [index, setIndex] = useState(null)
  const open = index === null ? null : gallery[index]

  const step = useCallback((direction) => setIndex((current) => (current + direction + gallery.length) % gallery.length), [])


  useEffect(() => {
    if (index === null) return
    const onKey = (event) => {
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, step])

  return <>
    <PageHero image={heroPhoto} width="1600" height="900">
      <p className="eyebrow hero-in" style={{ '--i': 0 }}>Gallery</p>
      <h1 className="hero-in" style={{ '--i': 1 }}>Soy, roe and a bowl of rice</h1>
      <p className="lede hero-in" style={{ '--i': 2 }}>Select any photo or video to see it larger.</p>
      <div className="action-row hero-in" style={{ '--i': 3 }}>
        <a className="button secondary" href={instagram} target="_blank" rel="noopener noreferrer"><BrandIcon icon={siInstagram} /> More on {instagramHandle}</a>
      </div>
    </PageHero>

    <Reveal className="wrap section" aria-label="Photos">
      <ul className="masonry">
        {gallery.map((item, itemIndex) => <li key={item.src} data-reveal>
          <button type="button" className="media-frame masonry-tile" onClick={() => setIndex(itemIndex)}
            data-loading={item.type === 'video' ? 'Loading video' : 'Loading image'} style={{ aspectRatio: `${item.width} / ${item.height}` }}
            aria-label={(item.type === 'video' ? 'Play video: ' : 'Enlarge: ') + item.alt}>
            <img src={item.type === 'video' ? item.poster : item.src} alt="" width={item.width} height={item.height} loading="lazy" decoding="async" />
            {item.type === 'video' && <span className="play-badge" aria-hidden="true"><Play /></span>}
          </button>
        </li>)}
      </ul>
    </Reveal>

    <Lightbox item={open} onClose={() => setIndex(null)} caption={open && `${index + 1} / ${gallery.length}`}>
      {open && <>
        <button type="button" className="lightbox-button lightbox-prev" aria-label="Previous" onClick={() => step(-1)}><ChevronLeft /></button>
        <button type="button" className="lightbox-button lightbox-next" aria-label="Next" onClick={() => step(1)}><ChevronRight /></button>
      </>}
    </Lightbox>
  </>
}
