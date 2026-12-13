import React, { useEffect, useRef, useState } from 'react'
import { MessageSquarePlus, Star } from 'lucide-react'
import { googleReviews, rating, reviews, yelp } from '../data/business'
import googleLogo from '../assets/logos/google-reviews.webp'
import yelpLogo from '../assets/logos/yelp.webp'

const dishes = import.meta.glob('../assets/dishes/*.webp', { eager: true, import: 'default' })

// Rounds to the nearest half star, so 4.4 shows four and a half.
function Stars({ value, label }) {
  const rounded = Math.round(value * 2) / 2
  return <span className="stars" role="img" aria-label={label}>
    {Array.from({ length: 5 }, (_, index) => {
      const fill = Math.min(1, Math.max(0, rounded - index))
      return <span key={index} className="star" style={{ '--s': index }}>
        <Star aria-hidden="true" />
        {fill > 0 && <Star aria-hidden="true" data-fill={fill === 1 ? 'full' : 'half'} />}
      </span>
    })}
  </span>
}

function ReviewCards({ duplicate = false }) {
  return <ul className="review-cards" aria-hidden={duplicate || undefined}>
    {reviews.map(({ name, excerpt, source, rating: stars, photo, photoAlt }) => <li key={name} className="review-card" data-photo={photo ? true : undefined}>
      {photo && <div className="media-frame review-photo" data-loading="Loading image">
        <img src={dishes[`../assets/dishes/${photo}.webp`]} alt={duplicate ? '' : photoAlt} width="560" height="560" loading="lazy" decoding="async" />
      </div>}
      <Stars value={stars} label={stars + ' out of 5 stars'} />
      <blockquote><p>“{excerpt}”</p></blockquote>
      <div className="review-credit"><span>{name}</span><span>{source}</span></div>
    </li>)}
  </ul>
}

export function Reviews() {
  const viewport = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(viewport.current)
    return () => observer.disconnect()
  }, [])

  return <section className="section reviews" aria-labelledby="reviews-heading">
    <div className="wrap section-head">
      <h2 id="reviews-heading">Our Guests Love Us!</h2>
      <div className="rating-summary">
        <div className="rating-logos">
          <a href={googleReviews} target="_blank" rel="noopener noreferrer" aria-label="Read reviews on Google (opens in a new tab)">
            <img className="google-logo" src={googleLogo} alt="" width="360" height="145" loading="lazy" decoding="async" />
          </a>
          <a href={yelp} target="_blank" rel="noopener noreferrer" aria-label="Read reviews on Yelp (opens in a new tab)">
            <img className="yelp-logo" src={yelpLogo} alt="" width="300" height="121" loading="lazy" decoding="async" />
          </a>
        </div>
        <div className="rating-score">
          <strong>{rating.value}</strong>
          <Stars value={rating.value} label={`Rated ${rating.value} out of 5 on ${rating.source}`} />
          <span>{rating.count} {rating.source} reviews</span>
        </div>
      </div>
    </div>
    <div ref={viewport} className="review-viewport">
      <div className="review-track" data-visible={visible}>
        <ReviewCards />
        <ReviewCards duplicate />
      </div>
    </div>
    <div className="wrap reviews-cta">
      <a className="button primary" href={googleReviews} target="_blank" rel="noopener noreferrer"><MessageSquarePlus aria-hidden="true" /> Leave a Review</a>
    </div>
  </section>
}
