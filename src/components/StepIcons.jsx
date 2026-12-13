import React from 'react'

// Small looping illustrations for the "How to eat" steps. They animate only while their step is active (see styles.css).
const ORANGE = '#ff8a1f', ROE = '#ffb347', SHELL = '#7a2a1a', RICE = '#f6eedc', NORI = '#1f3a24', LINE = '#ffffff'

function Crack() {
  return <svg viewBox="0 0 72 72">
    <g stroke={LINE} strokeWidth="3" strokeLinecap="round" fill="none">
      <path d="M16 46 l-9 5 M18 51 l-7 8 M56 46 l9 5 M54 51 l7 8" />
    </g>
    <path d="M13 42 Q36 64 59 42 Z" fill={ORANGE} stroke={LINE} strokeWidth="3" strokeLinejoin="round" />
    <g className="icon-roe" fill={ROE}><circle cx="27" cy="46" r="3.4" /><circle cx="36" cy="49" r="3.8" /><circle cx="45" cy="46" r="3.4" /></g>
    <g className="icon-lid">
      <path d="M13 42 Q36 16 59 42 Z" fill={SHELL} stroke={LINE} strokeWidth="3" strokeLinejoin="round" />
      <path d="M26 33 l3 3 M36 29 v4 M46 33 l-3 3" stroke={LINE} strokeWidth="2.4" strokeLinecap="round" opacity=".7" />
    </g>
  </svg>
}

function Scoop() {
  return <svg viewBox="0 0 72 72">
    <path d="M10 42 H62 Q60 62 36 62 Q12 62 10 42 Z" fill="#2a2a2a" stroke={LINE} strokeWidth="3" strokeLinejoin="round" />
    <path d="M14 42 Q20 31 36 31 Q52 31 58 42 Z" fill={RICE} stroke={LINE} strokeWidth="2.4" strokeLinejoin="round" />
    <g fill={ROE}><circle cx="30" cy="38" r="2.2" /><circle cx="40" cy="36" r="2" /></g>
    <g className="icon-spoon">
      <path d="M38 34 L60 8" stroke={LINE} strokeWidth="4.5" strokeLinecap="round" />
      <ellipse cx="35" cy="37" rx="9" ry="5.5" transform="rotate(-48 35 37)" fill="#d9d9d9" stroke={LINE} strokeWidth="2.4" />
      <g className="icon-spoonful"><ellipse cx="34" cy="36" rx="5.5" ry="3.2" transform="rotate(-48 34 36)" fill={RICE} /><circle cx="35" cy="35" r="2" fill={ORANGE} /></g>
    </g>
  </svg>
}

function Wrap() {
  return <svg viewBox="0 0 72 72">
    <rect x="10" y="18" width="52" height="38" rx="3" fill={NORI} stroke={LINE} strokeWidth="3" />
    <ellipse cx="36" cy="37" rx="14" ry="9" fill={RICE} />
    <g fill={ORANGE}><circle cx="31" cy="35" r="2.6" /><circle cx="38" cy="39" r="2.8" /><circle cx="42" cy="34" r="2.2" /></g>
    <g className="icon-flap"><rect x="36" y="18" width="26" height="38" rx="3" fill="#2b4d31" stroke={LINE} strokeWidth="3" /></g>
  </svg>
}

const icons = { crack: Crack, scoop: Scoop, wrap: Wrap }

export function StepIcon({ name }) {
  const Icon = icons[name]
  return <span className={'step-icon step-icon-' + name} aria-hidden="true"><Icon /></span>
}
