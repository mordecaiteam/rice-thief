import React from 'react'
import { Link } from 'react-router-dom'
import { CallLink } from '../components/SiteFrame'

export function NotFound() {
  return <section className="inner-hero not-found">
    <div className="wrap inner-hero-grid">
      <div className="hero-copy">
        <p className="eyebrow hero-in" style={{ '--i': 0 }}>Error 404</p>
        <h1 className="hero-in" style={{ '--i': 1 }}>This page got stolen.</h1>
        <p className="lede hero-in" style={{ '--i': 2 }}>The page you're looking for doesn't exist or has moved. The crab is still where it always is.</p>
        <div className="action-row hero-in" style={{ '--i': 3 }}>
          <Link className="button primary" to="/">Back to Home</Link>
          <Link className="button secondary" to="/menu">See the menu</Link>
          <CallLink className="button ghost" />
        </div>
      </div>
    </div>
  </section>
}
