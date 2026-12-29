"use client"

import Image from "next/image"
import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react"

export type Mockup = { src: string; alt: string; label: string }

const GalleryContext = createContext<((src: string, trigger: HTMLButtonElement) => void) | null>(null)
const control = "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 px-4 text-sm font-semibold text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"

export function ReportLightbox({ images, children }: { images: Mockup[]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const [selected, setSelected] = useState<number | null>(null)
  const [zoom, setZoom] = useState(false)
  const isOpen = selected !== null
  const image = selected === null ? null : images[selected]

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => { document.body.style.overflow = previousOverflow }
  }, [isOpen])

  useEffect(() => {
    const panel = viewport.current
    if (panel) panel.scrollTo({ top: zoom ? (panel.scrollHeight - panel.clientHeight) / 2 : 0, left: zoom ? (panel.scrollWidth - panel.clientWidth) / 2 : 0 })
  }, [selected, zoom])

  function open(src: string, trigger: HTMLButtonElement) {
    const index = images.findIndex(item => item.src === src)
    if (index < 0 || !dialog.current || dialog.current.open) return
    opener.current = trigger
    setZoom(false)
    setSelected(index)
    dialog.current.showModal()
    closeButton.current?.focus({ preventScroll: true })
  }

  function close() {
    dialog.current?.close()
  }

  function onClosed() {
    setSelected(null)
    setZoom(false)
    const trigger = opener.current
    opener.current = null
    trigger?.focus({ preventScroll: true })
  }

  function navigate(delta: number) {
    setZoom(false)
    setSelected(index => index === null ? null : (index + delta + images.length) % images.length)
  }

  return (
    <GalleryContext.Provider value={open}>
      {children}
      <dialog ref={dialog} aria-labelledby={titleId} aria-modal="true" dir="rtl" onClose={onClosed}
        onClick={event => { if (event.target === event.currentTarget) close() }}
        onKeyDown={event => {
          if (zoom && event.target === viewport.current) return
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault()
            navigate(event.key === "ArrowLeft" ? 1 : -1)
          }
        }}
        className="fixed inset-0 m-auto max-h-[94dvh] w-[min(96vw,1200px)] max-w-none overflow-hidden rounded-2xl border border-white/20 bg-zinc-950 p-0 text-white shadow-2xl backdrop:bg-black/80">
        <div className="flex max-h-[94dvh] flex-col gap-2 p-3 sm:p-4">
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
            <div className="min-w-0 flex-1" aria-live="polite">
              <h2 id={titleId} className="text-sm font-bold sm:text-lg">{image?.label ?? "عرض الصورة"}</h2>
              {selected !== null && <p className="text-xs text-white/75"><bdi>{selected + 1} / {images.length}</bdi></p>}
            </div>
            <button ref={closeButton} type="button" className={control} onClick={close} aria-label="إغلاق عرض الصورة">إغلاق ×</button>
          </div>
          <div ref={viewport} dir="ltr" tabIndex={zoom ? 0 : -1} aria-label="منطقة عرض الصورة" className="min-h-0 flex-1 overflow-auto rounded-lg bg-black/40">
            {image && <Image key={image.src} src={image.src} alt={image.alt} width={1600} height={1067} unoptimized
              className={zoom ? "h-auto w-[1600px] max-w-none" : "mx-auto block h-auto max-h-[64dvh] w-full object-contain"} />}
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
            <button type="button" className={control} onClick={() => navigate(-1)} aria-label="الصورة السابقة">→ السابق</button>
            <button type="button" className={control} aria-pressed={zoom} onClick={() => setZoom(value => !value)}>{zoom ? "ملاءمة الشاشة" : <>تكبير <bdi>100%</bdi></>}</button>
            <button type="button" className={control} onClick={() => navigate(1)} aria-label="الصورة التالية">التالي ←</button>
          </div>
        </div>
      </dialog>
    </GalleryContext.Provider>
  )
}

export function MockupImage({ item, hero = false, sizes }: { item: Mockup; hero?: boolean; sizes: string }) {
  const open = useContext(GalleryContext)
  return (
    <figure className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary">
      <button type="button" aria-haspopup="dialog" aria-label={`تكبير ${item.label}`} onClick={event => open?.(item.src, event.currentTarget)} className="group relative block w-full cursor-zoom-in focus-visible:outline-none">
        <Image src={item.src} alt={item.alt} width={1600} height={1067} sizes={sizes} priority={hero} className="aspect-[1600/1067] w-full object-contain transition-opacity duration-200 group-hover:opacity-95" />
        <span className="absolute bottom-2 left-2 rounded-full bg-black/75 px-2.5 py-1.5 text-xs font-semibold text-white sm:bottom-3 sm:left-3">تكبير +</span>
      </button>
      <figcaption className="border-t border-border px-3 py-3 text-xs font-semibold text-muted-foreground sm:px-4 sm:text-sm">{item.label}</figcaption>
    </figure>
  )
}
