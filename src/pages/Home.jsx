import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Maximize2, Pause, Play, UtensilsCrossed } from 'lucide-react'
import { siDoordash, siUbereats } from 'simple-icons'
import { BrandIcon, CallLink, Hours, MapEmbed, ReserveLink, VisitActions } from '../components/SiteFrame'
import { OpenStatus } from '../components/OpenStatus'
import { Reveal } from '../components/Reveal'
import { GalleryMarquee } from '../components/GalleryMarquee'
import { Reviews } from '../components/Reviews'
import { Lightbox } from '../components/Lightbox'
import { StepIcon } from '../components/StepIcons'
import { useCardStack, useScrollSteps } from '../components/useScroll'
import { signatures } from '../data/menu'
import { doordash, uberEats } from '../data/business'
import { critics, outlets } from '../data/press'
import heroDesktop from '../assets/video/hero-desktop.webm'
import heroDesktopPoster from '../assets/video/hero-desktop-poster.webp'
import heroMobile from '../assets/video/hero-mobile.webm'
import heroMobilePoster from '../assets/video/hero-mobile-poster.webp'
import firstTime from '../assets/photos/first_time_img.webp'
import lattice from '../assets/photos/lattice.webp'
import storefront from '../assets/photos/storefront.webp'
import tables from '../assets/photos/tables.webp'
import takeout from '../assets/photos/takeout.webp'

const external = { target: '_blank', rel: 'noopener noreferrer' }
const phoneLayout = '(max-width: 52rem)'

function Hero() {
  return <section className="hero" aria-labelledby="hero-heading">
    <HeroVideo />
    <div className="hero-scrim" aria-hidden="true" />
    <div className="wrap hero-copy">
      <h1 id="hero-heading" className="hero-in" style={{ '--i': 0 }}>The crab that steals your rice.</h1>
      <p className="lede hero-in" style={{ '--i': 1 }}>
        In Korea, a dish so good you can't stop eating rice with it is called a <span lang="ko-Latn" className="term">bap doduk</span>, a rice thief.
        Ours is ganjang gejang: raw crab cured in house soy until it turns sweet, savory and rich with roe.
      </p>
      <div className="action-row hero-in" style={{ '--i': 2 }} data-hero-actions>
        <ReserveLink />
        <Link className="button secondary" to="/menu" target="_blank" rel="noopener"><UtensilsCrossed aria-hidden="true" /> View Menu</Link>
      </div>
    </div>
  </section>
}

// Background video: a portrait clip on phones, a landscape montage on larger screens.
// The poster shows first and stays if the video can't play.
function HeroVideo() {
  const video = useRef(null)
  const [state, setState] = useState('loading')

  useEffect(() => {
    const element = video.current
    const phone = matchMedia(phoneLayout)
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const load = () => {
      element.poster = phone.matches ? heroMobilePoster : heroDesktopPoster
      element.src = phone.matches ? heroMobile : heroDesktop
      if (reduce) { element.preload = 'metadata'; setState('paused'); return }
      element.play().catch(() => setState((current) => current === 'failed' ? current : 'paused'))
    }
    load()
    phone.addEventListener('change', load)
    return () => phone.removeEventListener('change', load)
  }, [])

  function toggle() {
    const element = video.current
    if (element.paused) element.play().catch(() => setState('failed'))
    else element.pause()
  }

  const playing = state === 'playing'
  return <>
  <div className="hero-media media-frame" data-loading="Loading video" data-state={state}>
    <picture>
      <source media={phoneLayout} srcSet={heroMobilePoster} width="576" height="1024" />
      <img src={heroDesktopPoster} alt="" width="1280" height="614" fetchPriority="high" decoding="async" />
    </picture>
    <video ref={video} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}
      onPlaying={() => setState('playing')} onPause={() => setState('paused')} onError={() => setState('failed')} />
  </div>
    {state !== 'failed' && <button type="button" className="video-toggle" onClick={toggle}
      aria-label={playing ? 'Pause background video' : 'Play background video'}>
      {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
    </button>}
  </>
}

function Signatures() {
  const [open, setOpen] = useState(null)
  return <Reveal className="section wrap signatures" aria-labelledby="signatures-heading">
    <div className="section-head" data-reveal>
      <h2 id="signatures-heading">Signature dishes</h2>
    </div>
    <ul className="dish-grid">
      {signatures.map((dish) => <li key={dish.name} className="dish-card" data-reveal>
        <button type="button" className="media-frame dish-photo" data-loading="Loading image" aria-label={'Enlarge photo: ' + dish.name}
          onClick={() => setOpen(dish.large)}>
          <img src={dish.photo} alt="" width="560" height="560" loading="lazy" decoding="async" />
          {dish.note && <span className="dish-note">{dish.note}</span>}
          <span className="enlarge-badge" aria-hidden="true"><Maximize2 /></span>
        </button>
        <div className="dish-body">
          <h3>{dish.name}<span className="price">{dish.price}</span></h3>
          <p>{dish.description}</p>
        </div>
      </li>)}
    </ul>
    <div className="section-foot" data-reveal>
      <Link className="button primary" to="/menu" target="_blank" rel="noopener">View Full Menu <ArrowRight aria-hidden="true" /></Link>
    </div>
    <Lightbox item={open} onClose={() => setOpen(null)} />
  </Reveal>
}

function Story() {
  return <Reveal className="section story-section" aria-labelledby="story-heading">
    <div className="wrap">
      <div className="story-intro">
        <div data-reveal>
          <p className="eyebrow">Our story</p>
          <h2 id="story-heading">A family recipe, celebrated by New York's critics</h2>
          <p>Jong Sook Jang's soy-marinated crab began at home in 2022. It now fills a dining room on 30th Street.</p>
        </div>
        <div className="media-frame story-photo" data-loading="Loading image" data-reveal="scale">
          <img src={lattice} alt="Backlit wood lattice windows in the Rice Thief dining room" width="1800" height="863" loading="lazy" decoding="async" />
        </div>
      </div>
      <ul className="critics">
        {critics.map(({ outlet, quote, credit, rating, href }) => <li key={quote} data-reveal>
          <a className="critic" href={href} {...external}>
            <span className="critic-logo" data-outlet={outlet}>
              <img src={outlets[outlet].logo} alt={outlets[outlet].name} width={outlets[outlet].width} height={outlets[outlet].height} loading="lazy" decoding="async" />
            </span>
            <blockquote><p>“{quote}”</p></blockquote>
            <span className="critic-credit">{credit}{rating && <strong>{rating}<small> / 10</small></strong>}</span>
          </a>
        </li>)}
      </ul>
      <div className="section-foot" data-reveal><Link className="button secondary" to="/story" target="_blank" rel="noopener">Read our story <ArrowRight aria-hidden="true" /></Link></div>
    </div>
  </Reveal>
}

const steps = [
  { icon: 'crack', title: 'Crack open the shell', text: 'Lift the top shell. The roe and soft meat inside have soaked up the soy marinade.' },
  { icon: 'scoop', title: 'Scoop it over rice', text: 'Spoon the roe and a little marinade over warm rice and mix it right in the shell.' },
  { icon: 'wrap', title: 'Wrap it in seaweed', text: 'Fold a spoonful into roasted seaweed. Repeat until the rice is gone, then order more.' },
]

function HowToEat() {
  const list = useRef(null)
  useScrollSteps(list)
  return <section className="section how-to" aria-labelledby="how-heading">
    <div className="wrap how-grid">
      <div className="how-photo-wrap">
        <div className="media-frame how-photo" data-loading="Loading image">
          <img src={firstTime} alt="Soy-marinated seafood platter with a bowl of rice and roasted seaweed" width="960" height="640" loading="lazy" decoding="async" />
        </div>
      </div>
      <div className="how-copy">
        <p className="eyebrow">First time?</p>
        <h2 id="how-heading">How to eat ganjang gejang</h2>
        <ol ref={list} className="steps">
          {steps.map(({ icon, title, text }, index) => <li key={title} data-step data-active="false">
            <span className="step-number" aria-hidden="true">{index + 1}</span>
            <div className="step-body"><h3>{title}</h3><p>{text}</p></div>
            <StepIcon name={icon} />
          </li>)}
        </ol>
        <p className="cooked-note">Not into raw seafood? Abalone congee, galbi tang and gamjatang are all cooked.</p>
      </div>
    </div>
  </section>
}

const ways = [
  {
    title: 'Book a table', text: 'Lunch or dinner, reserved on Resy.', action: <ReserveLink />,
    photo: tables, alt: 'Set tables under a painted mural at Rice Thief', width: 1200, height: 575,
  },
  {
    title: 'Walk in', text: 'Call ahead to join the waitlist.', action: <CallLink className="button primary">Call for the Waitlist</CallLink>,
    photo: storefront, alt: 'The Rice Thief storefront and sign on 30th Street', width: 1200, height: 575,
  },
  {
    title: 'Take it home', text: 'Pickup or delivery to your door.',
    action: <div className="delivery-links">
      <a className="button secondary delivery doordash" href={doordash} {...external}><BrandIcon icon={siDoordash} /> DoorDash</a>
      <a className="button secondary delivery ubereats" href={uberEats} {...external}><BrandIcon icon={siUbereats} /> Uber Eats</a>
    </div>,
    photo: takeout, alt: 'Rice Thief takeout bags ready for pickup', width: 1200, height: 575, focus: '8% 50%',
  },
]

// Full-width cards that stack like a deck: each one pins under the header and the next slides over it.
function WaysToEat() {
  const deck = useRef(null)
  useCardStack(deck)
  return <section className="section ways" aria-labelledby="ways-heading">
    <div className="wrap">
      <div className="section-head"><h2 id="ways-heading">Book, walk in or take it home</h2></div>
      <div ref={deck} className="deck">
        {ways.map(({ title, text, action, photo, alt, width, height, focus }, index) => <article key={title} className="deck-card" style={{ '--i': index }}>
          <div className="deck-inner">
            <div className="media-frame deck-photo" data-loading="Loading image">
              <img src={photo} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ objectPosition: focus }} />
            </div>
            <div className="deck-copy">
              <h3>{title}</h3>
              <p>{text}</p>
              {action}
            </div>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

function HomeVisit() {
  return <Reveal className="section wrap home-visit" aria-labelledby="visit-heading">
    <div className="section-head" data-reveal>
      <h2 id="visit-heading">Visit Us in Long Island City</h2>
    </div>
    <div className="home-visit-grid">
      <div data-reveal><MapEmbed /></div>
      <div className="home-visit-info" data-reveal>
        <VisitActions />
        <div>
          <h3>Hours <OpenStatus className="status-pill" /></h3>
          <Hours />
        </div>
      </div>
    </div>
  </Reveal>
}

export function Home() {
  return <>
    <Hero />
    <Signatures />
    <Story />
    <HowToEat />
    <WaysToEat />
    <GalleryMarquee />
    <Reviews />
    <HomeVisit />
  </>
}
