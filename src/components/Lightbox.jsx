import React, { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

// Enlarged view for one photo or video. Closes with the X, a click on the empty space around it, or Escape (native dialog).
// item: { type: 'image' | 'video', full, fullWidth, fullHeight, alt, poster }
export function Lightbox({ item, onClose, caption, children }) {
  const dialog = useRef(null)

  useEffect(() => {
    const element = dialog.current
    if (item && !element.open) element.showModal()
    if (!item && element.open) element.close()
  }, [item])

  return <dialog ref={dialog} className="lightbox" aria-label={item?.alt ?? 'Enlarged view'} onClose={onClose}
    onClick={(event) => { if (event.target === event.currentTarget || event.target.classList.contains('lightbox-body')) event.currentTarget.close() }}>
    <form method="dialog"><button className="lightbox-button lightbox-close" aria-label="Close"><X /></button></form>
    {children}
    {item && <div className="lightbox-body">
      <figure key={item.full} className="lightbox-figure">
        <div className="media-frame" data-loading={item.type === 'video' ? 'Loading video' : 'Loading image'}
          style={{ aspectRatio: `${item.fullWidth} / ${item.fullHeight}` }}>
          {item.type === 'video'
            ? <video src={item.full} poster={item.poster} controls autoPlay loop muted playsInline preload="auto" aria-label={item.alt} />
            : <img src={item.full} alt={item.alt} width={item.fullWidth} height={item.fullHeight} />}
        </div>
        <figcaption>{item.alt}{caption && <span>{caption}</span>}</figcaption>
      </figure>
    </div>}
  </dialog>
}
