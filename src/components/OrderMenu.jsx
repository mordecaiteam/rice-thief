import React, { useEffect, useId, useRef, useState } from 'react'
import { ShoppingBag, X } from 'lucide-react'
import { siDoordash, siUbereats } from 'simple-icons'
import { doordash, orderOnline, uberEats } from '../data/business'

const choices = [
  { name: 'Uber Eats', href: uberEats, icon: siUbereats, brand: 'ubereats' },
  { name: 'DoorDash', href: doordash, icon: siDoordash, brand: 'doordash' },
  { name: 'Order Direct', href: orderOnline },
]

// One button that opens the three ways to order. While open it turns into an X that collapses them again.
// placement: 'down' or 'up' floats the choices below or above the button.
// When disabled turns true, such as when the phone action bar slides away, the choices close with it.
export function OrderMenu({ className = 'button secondary', children = 'Order Online', placement = 'down', disabled = false }) {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const button = useRef(null)
  const id = useId()

  useEffect(() => { if (disabled) setOpen(false) }, [disabled])
  useEffect(() => {
    if (!open) return
    const onPointer = (event) => { if (!root.current.contains(event.target)) setOpen(false) }
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      event.stopPropagation()
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return <div ref={root} className="order-menu" data-placement={placement} data-open={open}>
    <button ref={button} type="button" className={className} aria-expanded={open} aria-controls={id}
      aria-label={open ? 'Close ordering options' : undefined} onClick={() => setOpen(!open)}>
      {/* The label keeps its space while the X shows, so the button never changes size. */}
      <span className="order-label"><ShoppingBag aria-hidden="true" /> {children}</span>
      <X className="order-x" aria-hidden="true" />
    </button>
    <div id={id} className="order-choices" inert={!open}>
      <ul>
        {choices.map(({ name, href, icon, brand }, index) => <li key={name} style={{ '--i': index }}>
          <a href={href} target="_blank" rel="noopener noreferrer" data-brand={brand} onClick={() => setOpen(false)}>
            {icon ? <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d={icon.path} /></svg> : <ShoppingBag aria-hidden="true" />}
            {name}
          </a>
        </li>)}
      </ul>
    </div>
  </div>
}
