"use client"

import { useRef, useState } from "react"
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react"

// height: null = image's natural height, or a number in px (e.g. 420)
const items = [
  {
    title: "Supermarket Aisles",
    category: "Supermarket",
    location: "",
    description: "Rows of white and green racks laid out across a full store floor.",
    images: ["/gallery/5_1.jpeg", "/gallery/5_2.jpeg"],
    height: null,
  },
  {
    title: "Green Back Racks",
    category: "Wall Racks",
    location: "",
    description: "White shelves with bright green back panels.",
    images: ["/gallery/3_1.jpeg", "/gallery/3_2.jpeg"],
    height: null,
  },
  {
    title: "Blue Gondola Racks",
    category: "Supermarket",
    location: "",
    description: "Blue and white racks with rounded end units.",
    images: ["/gallery/17.jpeg"],
    height: null,
  },
  {
    title: "White Wall Racks",
    category: "Wall Racks",
    location: "",
    description: "Tall white shelving units for walls and floor display.",
    images: ["/gallery/2_1.jpeg", "/gallery/2_2.jpeg", "/gallery/2_3.jpeg"],
    height: null,
  },
  {
    title: "Display Rack",
    category: "Display",
    location: "",
    description: "A free-standing black rack with yellow-edged shelves.",
    images: ["/gallery/1.jpeg"],
    height: null,
  },
  {
    title: "Black Gondola Racks",
    category: "Supermarket",
    location: "",
    description: "Black double-sided racks with rounded end units.",
    images: ["/gallery/4_1.jpeg", "/gallery/4_2.jpeg", "/gallery/11.jpeg"],
    height: null,
  },
  {
    title: "Blue Racks and Bins",
    category: "Wall Racks",
    location: "",
    description: "Blue-framed racks with white shelves or blue storage bins.",
    images: ["/gallery/16.jpeg", "/gallery/15.jpeg"],
    height: null,
  },
  {
    title: "Green Store Fit-out",
    category: "Supermarket",
    location: "",
    description: "Green and white racks along the walls and aisles.",
    images: ["/gallery/6_1.jpeg", "/gallery/6_2.jpeg", "/gallery/6_3.jpeg"],
    height: null,
  },
  {
    title: "Red Edge Racks",
    category: "Wall Racks",
    location: "",
    description: "White shelving with red edge strips.",
    images: ["/gallery/18_1.jpeg"],
    height: null,
  },
//   {
//     title: "Orange Rack",
//     category: "Wall Racks",
//     location: "",
//     description: "White wall racks with orange and green edge strips.",
//     images: ["/gallery/19.jpeg"],
//     height: null,
//   },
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
  <span className="text-xl font-bold uppercase tracking-[0.2em] text-brand">Our Work</span>
  <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">Racks built and installed by us</h2>
  <p className="mt-3 text-slate-500">Explore our recent installations. Select any project to see more photos.</p>
</header>

<div className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4 xl:columns-5">
  {items.map((g, i) => (
    <button
      key={i}
      type="button"
      onClick={() => open(i)}
      aria-haspopup="dialog"
      className="group mb-4 block w-full break-inside-avoid text-left focus-visible:outline focus-visible:outline-4 focus-visible:outline-sky-500"
    >
      {/* image tile */}
      <span className="relative block overflow-hidden rounded-2xl bg-slate-100">
        <img
          src={g.images[0]}
          alt={g.title}
          loading="lazy"
          decoding="async"
          style={g.height ? { height: g.height } : undefined}
          className={`block w-full object-contain ${g.height ? "" : "h-auto"}`}
        />

        {/* dark tint on hover */}
        <span className="absolute inset-0 bg-slate-950/0 transition group-hover:bg-slate-950/25" />

        <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white text-slate-900 opacity-0 shadow transition group-hover:opacity-100 group-focus-visible:opacity-100">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>

        {g.images.length > 1 && (
          <span className="absolute bottom-3 right-3 rounded-full bg-slate-950/70 px-2.5 py-1 text-[0.7rem] font-bold text-white">
            {g.images.length} photos
          </span>
        )}
      </span>

      {/* caption below the image */}
      <span className="block px-1.5 pt-2">
        <span className="block text-sm font-bold leading-snug text-navy">{g.title}</span>
        <span className="block text-xs text-slate-500">{g.category}</span>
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