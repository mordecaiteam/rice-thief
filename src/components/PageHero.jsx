import React from 'react'

// Inner page hero: a photo behind a solid dark tint, with the text in front.
export function PageHero({ image, width, height, className = '', children }) {
  return <section className={'inner-hero photo-hero ' + className}>
    <div className="photo-hero-media" aria-hidden="true">
      <img src={image} alt="" width={width} height={height} fetchPriority="high" decoding="async" />
    </div>
    <div className="wrap inner-hero-grid"><div className="hero-copy">{children}</div></div>
  </section>
}
