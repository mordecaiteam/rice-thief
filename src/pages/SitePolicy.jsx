import React from 'react'
import { Link } from 'react-router-dom'
import { address, call, name, phone } from '../data/business'

const updated = 'December 11, 2026'
const external = { target: '_blank', rel: 'noopener noreferrer' }

function Privacy() {
  return <>
    <p>This policy explains what information the {name} website collects and how it is used.</p>
    <h2>Contact form</h2>
    <p>When you send a message through the form on the <Link className="text-link" to="/visit" target="_blank" rel="noopener">Visit</Link> page, we receive your name, email address and message. We use them only to reply to you and keep them no longer than needed to handle your request. We do not sell or share them for marketing.</p>
    <h2>Google Maps</h2>
    <p>The Home and Visit pages show an embedded Google Map. When it loads, Google may collect your IP address and set cookies under the <a className="text-link" href="https://policies.google.com/privacy" {...external}>Google Privacy Policy</a>. Directions links open Google Maps or Apple Maps, which apply their own policies.</p>
    <h2>Reservations and online ordering</h2>
    <p>Reservations are made on Resy and online orders are placed through DoorDash, Uber Eats or our ordering page, which DoorDash operates. Information you enter there is handled under those services' own privacy policies, not this one.</p>
    <h2>Cookies and analytics</h2>
    <p>This website does not set its own cookies and does not use analytics or advertising trackers. Fonts and images are served from this website, not from third parties.</p>
    <h2>Links to other websites</h2>
    <p>Links to Resy, online ordering, Instagram, review sites, press articles and map services open in a new tab. Those websites have their own privacy practices.</p>
    <h2>Hosting</h2>
    <p>Like most websites, our hosting provider may keep standard server logs, such as IP address, browser type and pages requested, to keep the site secure and running.</p>
  </>
}

function Terms() {
  return <>
    <p>By using the {name} website you agree to these terms.</p>
    <h2>Menu, prices and hours</h2>
    <p>Menu items, prices and hours on this website are for general information and can change without notice. Prices shown are from our online ordering menu and may differ for dine-in or with market availability. Call the restaurant to confirm before visiting.</p>
    <h2>Raw and undercooked food</h2>
    <p>Many of our dishes are served raw. Consuming raw or undercooked meats, poultry, seafood, shellfish or eggs may increase your risk of foodborne illness, especially if you have certain medical conditions. Tell your server about any allergies.</p>
    <h2>Reservations and orders</h2>
    <p>Reservations are handled by Resy and online orders by DoorDash or Uber Eats, under their own terms.</p>
    <h2>Messages</h2>
    <p>Do not send payment details or other sensitive information through the contact form. For time-sensitive questions, call the restaurant.</p>
    <h2>Links to other websites</h2>
    <p>We are not responsible for the content or practices of websites we link to.</p>
    <h2>Photos and content</h2>
    <p>Text, photos and the logo on this website belong to {name} or are used with permission. Do not reuse them without written permission.</p>
  </>
}

export function SitePolicy({ kind }) {
  const privacy = kind === 'privacy'
  return <section className="wrap section policy">
    <h1>{privacy ? 'Privacy Policy' : 'Terms of Service'}</h1>
    <p className="fine-print">Last updated {updated}</p>
    {privacy ? <Privacy /> : <Terms />}
    <h2>Contact</h2>
    <p>{name}, {address}. Phone <a className="text-link" href={call}>{phone}</a>.</p>
  </section>
}
