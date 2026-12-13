import React, { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { ReserveLink } from '../components/SiteFrame'
import { useScrollSteps } from '../components/useScroll'
import { accolades, articles, outlets } from '../data/press'
import lattice from '../assets/photos/lattice.webp'
import platter from '../assets/photos/platter-wide.webp'
import tableSpread from '../assets/photos/table-spread.webp'
import crabRoe from '../assets/photos/crab-roe.webp'

const external = { target: '_blank', rel: 'noopener noreferrer' }

// Facts drawn from Eater NY (2023, 2024, 2025), Grub Street (2023, 2025) and The Infatuation (2024).
const timeline = [
  { when: 'Fall 2022', title: 'A craving at home', text: 'Jong Sook Jang makes her son\'s favorite crab. One photo later, orders pour in.' },
  { when: 'Winter 2023', title: 'The delivery kitchen', text: 'Rice Thief moves into a Sunnyside ghost kitchen and builds a waitlist.' },
  { when: 'January 2024', title: 'A lease on 30th Street', text: 'The team signs for a space of its own in Long Island City.' },
  { when: '2024', title: 'The dining room opens', text: '38 seats, crabs flown in from Gunsan, and a spot among The Infatuation\'s best new restaurants.' },
  { when: 'January 2025', title: 'A sister spot', text: 'The team opens Sinsa, a Korean American wine bar in the East Village.' },
  { when: 'December 2025', title: 'The tower', text: 'Grub Street singles out the Rice Thief seafood tower.' },
]

// A rail draws itself down the page and each date opens as the rail reaches it.
function Timeline() {
  const list = useRef(null)
  useScrollSteps(list, .72)
  return <section className="section timeline-section" aria-labelledby="timeline-heading">
    <div className="wrap">
      <h2 id="timeline-heading">From home kitchen to 30th Street</h2>
      <ol ref={list} className="timeline">
        {timeline.map(({ when, title, text }) => <li key={title} data-step data-active="false">
          <span className="timeline-dot" aria-hidden="true" />
          <div className="timeline-card">
            <span className="timeline-when">{when}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </li>)}
      </ol>
    </div>
  </section>
}

// Headline with one phrase that gets highlighted by a marker when the clipping lands.
function Headline({ headline, mark }) {
  const at = headline.indexOf(mark)
  if (!mark || at < 0) return headline
  return <>{headline.slice(0, at)}<mark>{mark}</mark>{headline.slice(at + mark.length)}</>
}

function Clipping({ outlet, date, author, headline, mark, summary, href, rating, lead }) {
  const source = outlets[outlet]
  return <li className={lead ? 'clipping clipping-lead' : 'clipping'} data-step data-active="false">
    <a href={href} {...external}>
      {lead && <img className="clipping-photo" src={platter} alt="The Gunsan platter at Rice Thief" width="1600" height="900" loading="lazy" decoding="async" />}
      <div className="clipping-body">
        <p className="clipping-source">
          <img src={source.logo} alt={source.name} width={source.width} height={source.height} loading="lazy" decoding="async" data-outlet={outlet} />
          <span>{date}{author && <><br />By {author}</>}</span>
        </p>
        <h3><Headline headline={headline} mark={mark} /></h3>
        <p>{summary}</p>
        <span className="clipping-read">Read the story <ArrowUpRight aria-hidden="true" /></span>
      </div>
      {rating && <span className="clipping-stamp"><strong>{rating}</strong> out of 10</span>}
    </a>
  </li>
}

function Press() {
  const list = useRef(null)
  useScrollSteps(list, .85)
  return <section className="section press-section" aria-labelledby="press-heading">
    <div className="wrap">
      <div className="masthead">
        <p><span>New York</span><span>In the press</span><span>2023 - 2025</span></p>
        <h2 id="press-heading">Extra! Extra! Eat all about it</h2>
      </div>
      <ul ref={list} className="clippings">
        {articles.map((article, index) => <Clipping key={article.href} {...article} lead={index === 0} />)}
      </ul>
      <div className="accolades">
        <h3>As listed by The Infatuation</h3>
        <ul>{accolades.map(({ title, href }) => <li key={href}><a className="text-link" href={href} {...external}>{title} <ArrowUpRight aria-hidden="true" /></a></li>)}</ul>
      </div>
    </div>
  </section>
}

export function Story() {
  return <>
    <PageHero className="story-hero" image={lattice} width="1800" height="863">
      <p className="eyebrow hero-in" style={{ '--i': 0 }}>Our story</p>
      <h1 className="hero-in" style={{ '--i': 1 }}>A mother's marinade, a craving, and a waitlist.</h1>
    </PageHero>

    <Reveal className="section wrap story-family" aria-labelledby="family-heading">
      <div className="story-family-copy">
        <h2 id="family-heading" data-reveal>Recipes with a mother's touch</h2>
        <p data-reveal>Richard Jang left finance to build Rice Thief with his partner, Haiqi Yu, and his mother, Jong Sook Jang, who runs the kitchen.</p>
        <p data-reveal>Her soy marinade takes 50 ingredients and days to mature. The recipe stays in the family.</p>
      </div>
      <div className="story-family-photos">
        <div className="media-frame" data-loading="Loading image" data-reveal="scale">
          <img src={crabRoe} alt="Soy-marinated crab with roe held over rice" width="512" height="640" loading="lazy" decoding="async" />
        </div>
        <div className="media-frame" data-loading="Loading image" data-reveal="scale">
          <img src={tableSpread} alt="A full table of marinated crab and shrimp" width="515" height="640" loading="lazy" decoding="async" />
        </div>
      </div>
    </Reveal>

    <Timeline />
    <Press />

    <section className="section story-cta">
      <div className="wrap story-cta-inner">
        <h2>Taste what the fuss is about.</h2>
        <ReserveLink />
      </div>
    </section>
  </>
}
