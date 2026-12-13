import React, { useEffect, useState } from 'react'
import { schedule } from '../data/business'

const toMinutes = (time) => { const [h, m] = time.split(':').map(Number); return h * 60 + m }

export function formatTime(time) {
  const [h, m] = time.split(':').map(Number)
  const suffix = h >= 12 ? 'p.m.' : 'a.m.'
  const hour = h % 12 || 12
  return m ? `${hour}:${String(m).padStart(2, '0')} ${suffix}` : `${hour} ${suffix}`
}


// The restaurant's local time, whatever the visitor's time zone.
function newYorkNow() {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(new Date()).map(({ type, value }) => [type, value]))
  return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday), minutes: Number(parts.hour) * 60 + Number(parts.minute) }
}

export function currentStatus() {
  const { day, minutes } = newYorkNow()
  const today = schedule.find((entry) => entry.day === day)
  if (minutes >= toMinutes(today.opens) && minutes < toMinutes(today.closes)) {
    return { open: true, text: `Open now until ${formatTime(today.closes)}` }
  }
  if (minutes < toMinutes(today.opens)) return { open: false, text: `Opens today at ${formatTime(today.opens)}` }
  const next = schedule.find((entry) => entry.day === (day + 1) % 7)
  return { open: false, text: `Closed now. Opens tomorrow at ${formatTime(next.opens)}` }
}

// Prerendered as "Open 7 days" and updated in the browser, so the page never shows a stale status.
export function OpenStatus({ className = '' }) {
  const [status, setStatus] = useState(null)
  useEffect(() => {
    const update = () => setStatus(currentStatus())
    update()
    const timer = setInterval(update, 60_000)
    return () => clearInterval(timer)
  }, [])
  return <span className={'open-status ' + className} data-open={status ? status.open : undefined} aria-live="polite">
    {status ? status.text : 'Open 7 days'}
  </span>
}

export function todayIndex() {
  return newYorkNow().day
}
