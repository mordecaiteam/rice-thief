import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Flame, Maximize2 } from 'lucide-react'
import { menu } from '../data/menu'
import { onlineOrderingHours, phone } from '../data/business'
import { Lightbox } from '../components/Lightbox'
import { OrderMenu } from '../components/OrderMenu'
import { PageHero } from '../components/PageHero'
import { ReserveLink } from '../components/SiteFrame'
import { Reveal } from '../components/Reveal'
import heroPhoto from '../assets/photos/menu-hero.webp'

function Tags({ tags }) {
  if (!tags.length) return null
  return <span className="tags">
    {tags.includes('raw') && <span className="tag">Raw</span>}
    {tags.includes('spicy') && <span className="tag tag-spicy"><Flame aria-hidden="true" /> Spicy</span>}
  </span>
}

function Dish({ name, price, description, photo, large, tags, note, onEnlarge }) {
  return <li className={photo ? 'menu-item has-photo' : 'menu-item'} data-reveal>
    {photo && <button type="button" className="media-frame menu-photo" data-loading="Loading image" aria-label={'Enlarge photo: ' + name}
      onClick={() => onEnlarge(large)}>
      <img src={photo} alt="" width="560" height="560" loading="lazy" decoding="async" />
      <span className="enlarge-badge" aria-hidden="true"><Maximize2 /></span>
    </button>}
    <div className="menu-item-body">
      <h3><span>{name}</span><span className="price">{price}</span></h3>
      <p>{description}</p>
      {(note || tags.length > 0) && <div className="menu-item-meta">{note && <span className="dish-note-inline">{note}</span>}<Tags tags={tags} /></div>}
    </div>
  </li>
}

// Category bar that follows the reader down the page with every section in view. The marker slides to the current one.
function CategoryNav({ active }) {
  const bar = useRef(null)
  const [marker, setMarker] = useState(null)

  useLayoutEffect(() => {
    const place = () => {
      const link = bar.current.querySelector(`[data-id="${active}"]`)
      setMarker({ transform: `translate(${link.offsetLeft}px, ${link.offsetTop}px)`, width: link.offsetWidth, height: link.offsetHeight })
    }
    place()
    const observer = new ResizeObserver(place)
    observer.observe(bar.current)
    return () => observer.disconnect()
  }, [active])

  return <nav className="category-nav" aria-label="Menu sections">
    <div className="wrap category-list" ref={bar}>
      {menu.map(({ id, title, short }) => <a key={id} href={'#' + id} data-id={id} aria-current={active === id ? 'true' : undefined}
        onClick={(event) => {
          event.preventDefault()
          const section = document.getElementById(id)
          section.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
          history.replaceState(null, '', '#' + id)
        }}><span className="category-full">{title}</span><span className="category-short">{short}</span></a>)}
      {marker && <span className="category-marker" aria-hidden="true" style={marker} />}
    </div>
  </nav>
}

export function Menu() {
  const [active, setActive] = useState(menu[0].id)
  const [enlarged, setEnlarged] = useState(null)

  // The active section is the last one whose top has passed a line a third of the way down the screen.
  useEffect(() => {
    const sections = menu.map(({ id }) => document.getElementById(id))
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight / 3
      const current = sections.filter((section) => section.getBoundingClientRect().top <= line).pop() ?? sections[0]
      setActive(current.id)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return <>
    <PageHero className="menu-hero" image={heroPhoto} width="1600" height="900">
      <p className="eyebrow hero-in" style={{ '--i': 0 }}>Menu & prices</p>
      <h1 className="hero-in" style={{ '--i': 1 }}>Marinated, raw and rich. Hot, slow and comforting.</h1>
      <div className="action-row hero-in" style={{ '--i': 2 }} data-hero-actions>
        <ReserveLink compact />
        <OrderMenu>Order Online</OrderMenu>
      </div>
    </PageHero>
    <CategoryNav active={active} />
    <div className="wrap menu-layout">
      {menu.map(({ id, title, intro, items }) => <Reveal key={id} className="menu-section" id={id} aria-labelledby={id + '-heading'}>
        <header className="menu-section-head" data-reveal>
          <h2 id={id + '-heading'}>{title}</h2>
          <p>{intro}</p>
        </header>
        <ul className="menu-items">{items.map((item) => <Dish key={item.name} {...item} onEnlarge={setEnlarged} />)}</ul>
      </Reveal>)}
      <aside className="menu-notes">
        <p>Prices are from the restaurant's online ordering menu and may differ for dine-in. Market items and availability change with the catch, so call {phone} to check today's menu. Online ordering runs {onlineOrderingHours}.</p>
        <p>Consuming raw or undercooked meats, poultry, seafood, shellfish or eggs may increase your risk of foodborne illness, especially if you have certain medical conditions.</p>
      </aside>
    </div>
    <Lightbox item={enlarged} onClose={() => setEnlarged(null)} />
  </>
}
