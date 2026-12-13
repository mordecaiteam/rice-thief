import React, { useEffect, useLayoutEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { SiteFrame } from './components/SiteFrame'
import { Home } from './pages/Home'
import { Menu } from './pages/Menu'
import { Gallery } from './pages/Gallery'
import { Story } from './pages/Story'
import { Visit } from './pages/Visit'
import { SitePolicy } from './pages/SitePolicy'
import { NotFound } from './pages/NotFound'
import { notFoundPage, pages, siteUrl } from './data/business'

export function pageFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return pages.find((page) => page.path === path) ?? { ...notFoundPage, path: null }
}

function ScrollToPage() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

// Keeps the head in step during client-side navigation. The prerendered HTML already has the same values.
function PageHead() {
  const { pathname } = useLocation()
  useEffect(() => {
    const { title, description, path } = pageFor(pathname)
    const set = (selector, attribute, value) => document.head.querySelector(selector)?.setAttribute(attribute, value)
    document.title = title
    set('meta[name="description"]', 'content', description)
    set('meta[property="og:title"]', 'content', title)
    set('meta[property="og:description"]', 'content', description)
    if (path) {
      set('link[rel="canonical"]', 'href', siteUrl + path)
      set('meta[property="og:url"]', 'content', siteUrl + path)
    }
  }, [pathname])
  return null
}

// Soft cross-fade between pages after in-site navigation. The first load is handled by the hero's own entrance.
function PageTransition({ children }) {
  const { pathname } = useLocation()
  const page = useRef(null)
  const first = useRef(true)
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return }
    const node = page.current
    if (!node?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const animation = node.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
      { duration: 380, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' })
    return () => animation.cancel()
  }, [pathname])
  return <div ref={page} className="page">{children}</div>
}

export function App() {
  return <SiteFrame>
    <PageTransition>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/story" element={<Story />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/visit" element={<Visit />} />
        <Route path="/privacy" element={<SitePolicy kind="privacy" />} />
        <Route path="/terms" element={<SitePolicy kind="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PageTransition>
    <ScrollToPage />
    <PageHead />
  </SiteFrame>
}
