const PLACE_QUERY =
  "Arya Insulation Supermarket Rack, Slotted Angle Rack and Shopping Trolley Manufacturer, Nangli Sakrawati, New Delhi 110043"

export default function Map({
  address = "Arya Insulation Ground Floor Plot AT Kh No-13. 18/1 And 8 G Near Cocacola Factory Najafgarh South West Delhi-110043",
  title = "Arya Insulation location",
  zoom = 15,
  height = 450,
}) {
  const query = encodeURIComponent(PLACE_QUERY)

  const src = `https://www.google.com/maps?q=${query}&z=${zoom}&hl=en&output=embed`
  const viewUrl = `https://www.google.com/maps/search/?api=1&query=${query}`
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${query}`

  return (
    <section className="mx-auto w-[90%] py-12">
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Find us</h2>
          <a
            href={viewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-600 underline-offset-4 transition hover:text-blue-700 hover:underline"
          >
            {address}
          </a>
        </div>
        <a
          href={directions}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium underline underline-offset-4"
        >
          Get directions
        </a>
      </div>

      <div className="w-full overflow-hidden rounded-3xl">
        <iframe
          title={title}
          src={src}
          width="100%"
          height={height}
          style={{ border: 0, display: "block" }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  )
}