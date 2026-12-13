import React, { useEffect, useState } from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { CallLink, Hours, MapEmbed, ReserveLink } from '../components/SiteFrame'
import { PageHero } from '../components/PageHero'
import { OpenStatus } from '../components/OpenStatus'
import { Reveal } from '../components/Reveal'
import { address, appleMaps, call, directions, onlineOrderingHours, orderOnline, phone, resy } from '../data/business'
import storefront from '../assets/photos/storefront-wide.webp'

const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT
const external = { target: '_blank', rel: 'noopener noreferrer' }

const faqs = [
  { q: 'Do you take reservations?', a: <>Yes. Book lunch or dinner on <a className="text-link" href={resy} {...external}>Resy</a>. Walk-ins are welcome too, first come, first served. There can be a waitlist, so call <a className="text-link" href={call}>{phone}</a> during opening hours to check.</> },
  { q: 'Can I order pickup or delivery?', a: <>Yes. <a className="text-link" href={orderOnline} {...external}>Order online</a> for pickup or delivery, {onlineOrderingHours}.</> },
  { q: 'What is ganjang gejang?', a: 'A classic Korean dish of raw crab cured in a soy-based marinade. The meat turns silky and the roe rich and savory. It is eaten with rice, often wrapped in roasted seaweed.' },
  { q: 'Is the seafood raw?', a: 'The marinated crab, shrimp, salmon, scallops and abalone are served raw. Plenty of the menu is cooked, including the soups and stews, abalone congee, pancakes, LA galbi and pork belly.' },
  { q: 'Do you have spicy options?', a: 'Yes. Spicy marinated flower crab, the Spicy Set and Spicy Platter, gamjatang, army stew and spicy pork belly all bring the heat. Spicy dishes are marked on the menu.' },
  { q: 'How do I get there?', a: <>We're at {address}, a few minutes' walk from the 39 Av-Dutch Kills station on the N and W lines. <a className="text-link" href={directions} {...external}>Get directions</a>.</> },
]

function ContactForm() {
  const [status, setStatus] = useState('idle')

  async function sendMessage(event) {
    event.preventDefault()
    if (status === 'sending') return
    const fields = new FormData(event.currentTarget)
    setStatus('sending')
    try {
      if (contactEndpoint) {
        const response = await fetch(contactEndpoint, { method: 'POST', body: fields, headers: { Accept: 'application/json' } })
        if (!response.ok) throw new Error('Contact submission failed')
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 450))
      }
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') return <div className="contact-form contact-thanks" role="status">
    <h2>Thank you!</h2>
    <p>Your message has been sent. We'll get back to you as soon as we can. For today's waitlist, call {phone}.</p>
    {!contactEndpoint && <p className="fine-print">Demo preview: no message was actually sent.</p>}
  </div>

  return <form className="contact-form" aria-labelledby="contact-heading" onSubmit={sendMessage}>
    <div>
      <p className="eyebrow">Write to us</p>
      <h2 id="contact-heading">Send a message</h2>
      <p className="form-intro">For questions that can wait. For the waitlist or a same-day question, call {phone}.</p>
    </div>
    <div className="contact-fields">
      <label>Name<input name="name" autoComplete="name" maxLength={80} required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" maxLength={120} required /></label>
    </div>
    <label>Message<textarea name="message" rows={4} maxLength={1000} required /></label>
    <div><button className="button primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send Message'}</button></div>
    {status === 'error' && <p role="alert">Your message could not be sent. Please try again or call {phone}.</p>}
  </form>
}

export function Visit() {
  const [today, setToday] = useState(null)
  useEffect(() => {
    setToday(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'long' }).format(new Date()))
  }, [])

  return <>
    <PageHero className="visit-hero" image={storefront} width="1800" height="863">
      <p className="eyebrow hero-in" style={{ '--i': 0 }}>Visit</p>
      <h1 className="hero-in" style={{ '--i': 1 }}>Come hungry. We'll bring the rice.</h1>
      <p className="lede hero-in" style={{ '--i': 2 }}>Book a table on Resy, walk in and join the waitlist, or take it home.</p>
      <div className="action-row hero-in" style={{ '--i': 3 }} data-hero-actions>
        <ReserveLink />
        <CallLink>Call Us</CallLink>
      </div>
    </PageHero>

    <Reveal className="wrap section visit-contact" aria-label="Contact form"><div data-reveal><ContactForm /></div></Reveal>

    <Reveal className="wrap section visit-place" aria-label="Map, hours and address">
      <div className="visit-map" data-reveal>
        <MapEmbed />
        <div className="action-row map-actions">
          <a className="button primary" href={directions} {...external}><MapPin aria-hidden="true" /> Google Maps</a>
          <a className="button secondary" href={appleMaps} {...external}><MapPin aria-hidden="true" /> Apple Maps</a>
        </div>
      </div>
      <div className="visit-hours" data-reveal>
        <h2>Hours <OpenStatus className="status-pill" /></h2>
        <Hours today={today} />
      </div>
      <div className="visit-address" data-reveal>
        <h2>Address</h2>
        <a href={directions} {...external}>{address} <ArrowUpRight aria-hidden="true" /></a>
      </div>
    </Reveal>

    <Reveal className="section faq-section" aria-labelledby="faq-heading">
      <div className="wrap faq-grid">
        <div data-reveal>
          <p className="eyebrow">Good to know</p>
          <h2 id="faq-heading">Questions, answered</h2>
        </div>
        <div className="faq-list">
          {faqs.map(({ q, a }) => <details key={q} className="faq" data-reveal>
            <summary>{q}</summary>
            <div className="faq-answer"><p>{a}</p></div>
          </details>)}
        </div>
      </div>
    </Reveal>
  </>
}
