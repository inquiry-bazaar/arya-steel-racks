"use client"

import { useRef, useState } from "react"
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react"

const items = [
  {
    title: "Supermarket Aisles",
    category: "Supermarket",
    location: "",
    description: "Rows of white and green racks laid out across a full store floor.",
    images: ["/gallery/5_1.jpeg", "/gallery/5_2.jpeg"],
    size: "lg:col-span-2 lg:row-span-2",
  },
  {
    title: "Green Back Racks",
    category: "Wall Racks",
    location: "",
    description: "White shelves with bright green back panels.",
    images: ["/gallery/3_1.jpeg", "/gallery/3_2.jpeg"],
    size: "",
  },
  {
    title: "Blue Gondola Racks",
    category: "Supermarket",
    location: "",
    description: "Blue and white racks with rounded end units.",
    images: ["/gallery/17.jpeg"],
    size: "",
  },
  {
    title: "White Wall Racks",
    category: "Wall Racks",
    location: "",
    description: "Tall white shelving units for walls and floor display.",
    images: ["/gallery/2_1.jpeg", "/gallery/2_2.jpeg", "/gallery/2_3.jpeg"],
    size: "lg:col-span-2",
  },
  {
    title: "Display Rack",
    category: "Display",
    location: "",
    description: "A free-standing black rack with yellow-edged shelves.",
    images: ["/gallery/1.jpeg"],
    size: "lg:row-span-2",
  },
  {
    title: "Black Gondola Racks",
    category: "Supermarket",
    location: "",
    description: "Black double-sided racks with rounded end units.",
    images: ["/gallery/4_1.jpeg", "/gallery/4_2.jpeg", "/gallery/11.jpeg"],
    size: "lg:col-span-2",
  },
  {
    title: "Green Store Fit-out",
    category: "Supermarket",
    location: "",
    description: "Green and white racks along the walls and aisles.",
    images: ["/gallery/6_1.jpeg", "/gallery/6_2.jpeg", "/gallery/6_3.jpeg"],
    size: "",
  },
  {
    title: "Blue Racks and Bins",
    category: "Wall Racks",
    location: "",
    description: "Blue-framed racks with white shelves or blue storage bins.",
    images: ["/gallery/16.jpeg", "/gallery/15.jpeg"],
    size: "lg:col-span-1",
  },
    {
    title: "Blue Racks and Bins",
    category: "Wall Racks",
    location: "",
    description: "Blue-framed racks with white shelves or blue storage bins.",
    images: ["/gallery/18_1.jpeg"],
    size: "lg:col-span-1",
  },
    {
    title: "Orange Rack",
    category: "Wall Racks",
    location: "",
    description: "Blue-framed racks with white shelves or blue storage bins.",
    images: ["/gallery/19.jpeg"],
    size: "lg:col-span-1",
  },
]

const navBtn =
  "absolute top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-900 shadow-lg transition hover:scale-110 hover:bg-white"

export default function GalleryGrid() {
  const [active, setActive] = useState(0) // card shown in the popup
  const [photo, setPhoto] = useState(0) // photo within that card
  const dialogRef = useRef(null)
  const item = items[active]
  const total = item.images.length

  const open = (i) => {
    setActive(i)
    setPhoto(0)
    dialogRef.current.showModal()
  }
  const close = () => dialogRef.current.close()
  const step = (n) => setPhoto((photo + n + total) % total)

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") step(-1)
    if (e.key === "ArrowRight") step(1)
  }

  return (
    <section className="bg-gradient-to-b from-white to-[#f4f7fc] py-16 max-[720px]:py-10">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <header className="mx-auto mb-10 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Our Gallery</span>
          <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">Our racks and installations</h2>
          <p className="mt-3 text-slate-500">Tap any card to see more photos.</p>
        </header>

        <div className="grid grid-flow-dense auto-rows-[280px] gap-5 sm:grid-cols-2 lg:auto-rows-[250px] lg:grid-cols-4">
          {items.map((g, i) => (
            <button
              key={i}
              type="button"
              onClick={() => open(i)}
              aria-haspopup="dialog"
              className={`group relative isolate overflow-hidden rounded-3xl bg-slate-200 text-left shadow-[0_10px_30px_rgba(15,40,90,0.10)] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(15,40,90,0.25)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${g.size}`}
            >
              <img
                src={g.images[0]}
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

              <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-slate-900/50 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                {g.category}
              </span>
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
        onClick={(e) => e.target === e.currentTarget && close()} // backdrop click
        onKeyDown={onKeyDown}
        aria-labelledby="gallery-modal-title"
        className="m-auto max-h-[92vh] w-[min(56rem,calc(100%-2rem))] max-w-none overflow-y-auto rounded-3xl bg-white p-0 shadow-2xl backdrop:bg-slate-950/75 backdrop:backdrop-blur-sm"
      >
        <div className="gallery-pop">
          <div className="relative bg-slate-900">
            <img
              key={item.images[photo]}
              src={item.images[photo]}
              alt={item.title}
              className="h-[min(55vh,480px)] w-full object-contain"
            />
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-slate-900 shadow-lg transition hover:rotate-90 hover:bg-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous image"
                  className={`${navBtn} left-4`}
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next image" className={`${navBtn} right-4`}>
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="absolute bottom-4 right-4 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-bold text-white">
                  {photo + 1} / {total}
                </span>
              </>
            )}
          </div>

          <div className="p-7 max-[720px]:p-5">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{item.category}</span>
            <h2 id="gallery-modal-title" className="mt-2 text-2xl font-extrabold text-navy">
              {item.title}
            </h2>
            {item.location && (
              <span className="mt-3 flex items-center gap-1.5 text-sm font-medium text-slate-500">
                <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
                {item.location}
              </span>
            )}
            <p className="mt-4 leading-relaxed text-slate-600">{item.description}</p>
          </div>
        </div>
      </dialog>

    </section>
  )
}