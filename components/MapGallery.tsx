'use client'

import { useRef, useState } from 'react'

export type MapPlate = { n: number; title: string; alt: string }

/**
 * Thumbnails that open the full map in a dialog.
 * Without JavaScript, or a browser without <dialog>, each link still opens the full image.
 */
export function MapGallery({ plates }: { plates: MapPlate[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState<MapPlate | null>(null)

  function show(e: React.MouseEvent<HTMLAnchorElement>, plate: MapPlate) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    if (typeof dialog.current?.showModal !== 'function') return
    e.preventDefault()
    setOpen(plate)
    dialog.current.showModal()
  }

  return (
    <>
      <div className="plates">
        {plates.map((plate) => (
          <a key={plate.n} className="map" href={`/assets/maps/map-${plate.n}.jpg`} onClick={(e) => show(e, plate)}>
            <picture>
              <source srcSet={`/assets/maps/thumb-${plate.n}.webp`} type="image/webp" />
              <img src={`/assets/maps/thumb-${plate.n}.jpg`} alt={plate.alt} loading="lazy" width={600} height={848} />
            </picture>
            <span>
              <b>Plate {plate.n}</b> {plate.title}
            </span>
          </a>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Map at full size"
        onClose={() => setOpen(null)}
        // A click on the dark backdrop (the dialog itself, not its content) closes it.
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        <button className="lightbox-close" type="button" onClick={() => dialog.current?.close()}>
          Close
        </button>
        <figure>
          {open && (
            // Sized like the thumbnail so the box doesn't jump while the full map loads.
            <img src={`/assets/maps/map-${open.n}.jpg`} alt={open.alt} width={600} height={848} />
          )}
          <figcaption>{open && `Plate ${open.n} ${open.title}`}</figcaption>
        </figure>
      </dialog>
    </>
  )
}
