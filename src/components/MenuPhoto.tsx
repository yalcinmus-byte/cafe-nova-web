'use client'
import { useRef } from 'react'
import { Photo } from './Photo'

/** Menu thumbnail that opens the full photo. */
export function MenuPhoto({ src, name, description }: { src: string; name: string; description?: string | null }) {
  const box = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button type="button" className="menu-item__photo" onClick={() => box.current?.showModal()} aria-label={`See a larger photo of ${name}`}>
        <Photo src={src} alt="" sizes="144px" />
      </button>
      <dialog ref={box} className="photo-box" aria-label={name} onClick={(e) => { if (e.target === box.current) box.current?.close() }}>
        <figure>
          <Photo src={src} alt={name} sizes="(max-width: 700px) 92vw, 640px" />
          <figcaption><b>{name}</b>{description && <span>{description}</span>}</figcaption>
        </figure>
        <button type="button" className="photo-box__close" onClick={() => box.current?.close()} aria-label="Close photo">×</button>
      </dialog>
    </>
  )
}
