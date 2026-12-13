import React, { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { MapPin, Menu as MenuIcon, Phone, X } from 'lucide-react'
import {
  address, appleMaps, call, directions, hours, instagram, instagramHandle, mapEmbed, name, pages, phone, resy,
} from '../data/business'
import { siInstagram } from 'simple-icons'
import logoUrl from '../assets/logo.svg'
import { OrderMenu } from './OrderMenu'

const DirectionsContext = React.createContext(null)
const external = { target: '_blank', rel: 'noopener noreferrer' }

export function Logo({ className = '' }) {
  // Drawn as a mask so it takes the text color of the header or footer from one cached file.
  return <span className={'logo ' + className} aria-hidden="true" style={{ '--logo': `url("${logoUrl}")` }} />
}

export function BrandIcon({ icon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d={icon.path} /></svg>
}

function DirectionsButton({ children, className }) {
  const dialog = useContext(DirectionsContext)
  return <button type="button" className={className} aria-haspopup="dialog" aria-controls="directions-dialog"
    onClick={() => dialog.current.showModal()}><MapPin aria-hidden="true" /> {children}</button>
}

// Styled after Resy's own "Book Now" button: crab orange with the Resy wordmark in a white tag.
export function ReserveLink({ className = '', compact = false, children = 'Book Now' }) {
  return <a className={'resy-button ' + className} data-compact={compact || undefined} href={resy} {...external}
    aria-label={children + ' on Resy (opens in a new tab)'}>
    <span>{children}</span><span className="resy-badge" aria-hidden="true">RESY</span>
  </a>
}

export function CallLink({ className = 'button secondary', children }) {
  return <a className={className} href={call}><Phone aria-hidden="true" /> {children ?? phone}</a>
}

export function VisitActions() {
  return <div className="action-row">
    <CallLink className="button primary">Call Us</CallLink>
    <DirectionsButton className="button secondary">Get Directions</DirectionsButton>
  </div>
}

export function Hours({ today }) {
  return <dl className="hours">
    {hours.map(({ label, time, days }) => <div key={label} data-today={today && days.includes(today) || undefined}>
      <dt>{label}</dt><dd>{time}</dd>
    </div>)}
  </dl>
}

export function MapEmbed({ title = 'Google Maps showing Rice Thief on 30th Street in Long Island City' }) {
  return <div className="media-frame map-frame" data-loading="Loading Google Maps">
    <iframe src={mapEmbed} title={title} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
  </div>
}

function Brand() {
  return <Link to="/" className="brand" aria-label={name + ', home'}><Logo /><span>{name}</span></Link>
}

function NavigationLinks({ except }) {
  return <>{pages.filter((page) => page.nav && page.path !== except).map(({ path, nav }) => <NavLink key={path} to={path} end>{nav}</NavLink>)}</>
}

// Full-screen menu on phones. Closes after navigation, on Escape, or with the X.
// The panel sits outside the header, because the header's blur would otherwise trap a fixed panel inside it.
function useMobileMenu() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const { key } = useLocation()

  useEffect(() => setOpen(false), [key])
  useEffect(() => {
    if (!open) return
    document.documentElement.classList.add('menu-open')
    const onKey = (event) => {
      // Escape closes the directions chooser first when it is open on top of the menu.
      if (event.key === 'Escape' && !document.querySelector('dialog[open]')) { setOpen(false); toggle.current?.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const button = <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu"
    aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
    {open ? <X /> : <MenuIcon />}
  </button>

  const panel = <div id="mobile-menu" className="mobile-menu" data-open={open} inert={!open}>
    <nav aria-label="Mobile navigation" onClick={(event) => { if (event.target.closest('a')) setOpen(false) }}>
      <NavigationLinks />
    </nav>
    <div className="mobile-menu-actions">
      <ReserveLink />
      <DirectionsButton className="button secondary">Directions</DirectionsButton>
    </div>
    <p className="mobile-menu-meta"><a href={call}>{phone}</a></p>
  </div>

  return { button, panel }
}

export function SiteFrame({ children }) {
  const { pathname } = useLocation()
  const mapsDialog = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [heroVisible, setHeroVisible] = useState(true)
  const mobileMenu = useMobileMenu()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The phone action bar steps aside while the page's own hero buttons are on screen, so the same buttons never show twice.
  useLayoutEffect(() => {
    const hero = document.querySelector('[data-hero-actions]')
    if (!hero) { setHeroVisible(false); return }
    setHeroVisible(true)
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting))
    observer.observe(hero)
    return () => observer.disconnect()
  }, [pathname])

  return <DirectionsContext.Provider value={mapsDialog}>
    <a className="skip" href="#main" onClick={(event) => { event.preventDefault(); document.getElementById('main').focus() }}>Skip to content</a>
    <header className="site-header" data-scrolled={scrolled}>
      <div className="wrap header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation"><NavigationLinks /></nav>
        <div className="header-actions">
          <OrderMenu className="button ghost">Order</OrderMenu>
          <ReserveLink compact />
        </div>
        {mobileMenu.button}
      </div>
    </header>
    {mobileMenu.panel}
    <main id="main" tabIndex={-1}>{children}</main>
    {pathname.replace(/\/+$/, '') !== '/menu' && <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <Brand />
          <p>Korean soy-marinated seafood on 30th Street, Long Island City.</p>
        </div>
        <nav className="footer-nav" aria-labelledby="quick-links-heading">
          <h2 id="quick-links-heading">Quick Links</h2>
          <NavigationLinks except="/visit" />
        </nav>
        <div className="footer-contact">
          <h2>Visit Us</h2>
          <a href={directions} {...external}><MapPin aria-hidden="true" /><span>{address}</span></a>
          <a href={call}><Phone aria-hidden="true" /><span>{phone}</span></a>
          <a href={instagram} {...external}><BrandIcon icon={siInstagram} /><span>{instagramHandle}</span></a>
        </div>
      </div>
      <div className="wrap footer-legal">
        <span>© 2026 {name}</span>
        <nav aria-label="Site policies"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Service</Link></nav>
      </div>
    </footer>}
    <div className="mobile-actions" data-visible={!heroVisible} inert={heroVisible} role="navigation" aria-label="Quick actions">
      <a href={call}><Phone aria-hidden="true" /> Call</a>
      <OrderMenu className="" placement="up" disabled={heroVisible}>Order</OrderMenu>
      <a href={resy} {...external} aria-label="Book on Resy (opens in a new tab)">Book <span className="resy-badge" aria-hidden="true">RESY</span></a>
    </div>
    <dialog id="directions-dialog" ref={mapsDialog} className="directions-dialog" aria-labelledby="directions-heading" onClick={(event) => {
      if (event.target === event.currentTarget) event.currentTarget.close()
    }}>
      <div>
        <form method="dialog"><button type="submit" aria-label="Close directions"><X /></button></form>
        <h2 id="directions-heading">Get directions</h2>
        <p>{address}</p>
        <div className="action-row">
          <a className="button primary" href={directions} {...external} onClick={() => mapsDialog.current.close()}>Google Maps</a>
          <a className="button secondary" href={appleMaps} {...external} onClick={() => mapsDialog.current.close()}>Apple Maps</a>
        </div>
      </div>
    </dialog>
  </DirectionsContext.Provider>
}
