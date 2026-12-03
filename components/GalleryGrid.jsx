"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react"

const fmt = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })

const navBtn =
  "absolute top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-900 shadow-lg transition hover:scale-110 hover:bg-white"

// Bento tile sizes, repeating every 8 items. Kept here so Tailwind always generates these classes.
const spans = [
  "lg:col-span-2 lg:row-span-2",
  "",
  "",
  "lg:col-span-2",
  "lg:row-span-2",
  "lg:col-span-2",
  "",
  "lg:col-span-3",
]

// Accepts "/a.jpg", { image }, { src } or { img }, including statically imported images
const normalize = (g) => {
  const o = typeof g === "string" ? { image: g } : g
  const image = o.image ?? o.src ?? o.img
  return { ...o, image: image?.src ?? image, title: o.title ?? o.name ?? o.alt ?? "" }
}

export default function GalleryGrid({ items: raw = [] }) {
  const items = raw.map(normalize)
  const [active, setActive] = useState(null) // index of the open item
  const dialogRef = useRef(null)
  const isOpen = active !== null
  const item = isOpen ? items[active] : null

  const close = () => dialogRef.current?.close()
  const step = (n) => setActive((i) => (i + n + items.length) % items.length)

  // Open the native dialog and lock page scroll while it is open
  useEffect(() => {
    if (!isOpen) return
    dialogRef.current.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previous
    }
  }, [isOpen])

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") step(-1)
    if (e.key === "ArrowRight") step(1)
  }

  return (
    <section className="bg-gradient-to-b from-white to-[#f4f7fc] py-16 max-[720px]:py-10">
      <div className="mx-auto w-full max-w-[1256px] px-5 sm:px-8 lg:px-12">
      <header className="mx-auto mb-10 max-w-2xl text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Our Gallery</span>
        <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">Moments worth remembering</h2>
        <p className="mt-3 text-slate-500">Tap any card to see the full picture and its story.</p>
      </header>

      <div className="grid grid-flow-dense auto-rows-[280px] gap-5 sm:grid-cols-2 lg:auto-rows-[250px] lg:grid-cols-4">
        {items.map((g, i) => (
          <button
            key={g.id ?? i}
            type="button"
            onClick={() => setActive(i)}
            aria-haspopup="dialog"
            aria-label={g.title || `Open image ${i + 1}`}
            className={`group relative isolate overflow-hidden rounded-3xl bg-slate-200 text-left shadow-[0_10px_30px_rgba(15,40,90,0.10)] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(15,40,90,0.25)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${spans[i % spans.length]}`}
          >
            <img
              src={g.image}
              alt={g.title}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
            {/* light sweep on hover */}
            <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/20 opacity-0 blur-xl transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
            {/* inner frame */}
            <span className="absolute inset-3 rounded-2xl border border-white/0 transition duration-500 group-hover:border-white/50" />

            {g.category && (
            <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-white backdrop-blur-md">
              {g.category}
            </span>
            )}
            <span className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white text-slate-900 transition duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-visible:translate-y-0 sm:group-focus-visible:opacity-100">
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </span>

            <span className="absolute inset-x-0 bottom-0 block p-6">
              <span className="block text-lg font-extrabold leading-snug text-white">{g.title}</span>
              {g.location && (
              <span className="mt-2 flex items-center gap-1.5 text-xs font-medium text-white/75">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {g.location}
              </span>
              )}
              <span className="mt-3 block h-1 w-10 rounded-full bg-brand transition-all duration-500 group-hover:w-24" />
            </span>
          </button>
        ))}
      </div>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && close()} // backdrop click
        onKeyDown={onKeyDown}
        aria-labelledby="gallery-modal-title"
        className="m-auto max-h-[92vh] w-[min(56rem,calc(100%-2rem))] max-w-none overflow-y-auto rounded-3xl bg-white p-0 shadow-2xl backdrop:bg-slate-950/75 backdrop:backdrop-blur-sm"
      >
        {item && (
          <div className="gallery-pop">
            <div className="relative bg-slate-900">
              <img key={item.id} src={item.image} alt={item.title} className="h-[min(55vh,480px)] w-full object-cover" />
              <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-slate-900 shadow-lg transition hover:rotate-90 hover:bg-white">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => step(-1)} aria-label="Previous image" className={`${navBtn} left-4`}>
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next image" className={`${navBtn} right-4`}>
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="absolute bottom-4 right-4 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-bold text-white">
                {active + 1} / {items.length}
              </span>
            </div>

            <div className="p-7 max-[720px]:p-5">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{item.category}</span>
              <h2 id="gallery-modal-title" className="mt-2 text-2xl font-extrabold text-navy">{item.title}</h2>
              <div className="mt-3 flex flex-wrap gap-4 text-sm font-medium text-slate-500">
                {item.date && (
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4 text-brand" aria-hidden="true" />
                    {fmt(item.date)}
                  </span>
                )}
                {item.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
                    {item.location}
                  </span>
                )}
              </div>
              <p className="mt-4 leading-relaxed text-slate-600">{item.description}</p>
            </div>
          </div>
        )}
      </dialog>

    </section>
  )
}