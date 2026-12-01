const reviews = [
  ["\"Thank you Arya Display Rack, good behaviour and best material.\"", "Vineet Mishra · Supermarket Display Rack, New Delhi"],
  ["Rated 5 out of 5 for the Supermarket Display Rack.", "Sanjib Debbarma · Sonamura, Tripura"],
  ["Rated 5 out of 5 for the Grocery Store Rack.", "Sudip Chowdhury · Bardhaman, West Bengal"],
  ["Rated 5 out of 5 for the Wall Display Racks.", "Santosh · Talegaon Dabhade, Maharashtra"],
];

export default function Reviews() {
  return (
    <section id="delhi-reviews" className="border-b border-gray-200 bg-white">
      <div className="section-pad grid gap-7 py-12 sm:py-[72px] lg:grid-cols-[1fr_2fr]">
        <div className="flex flex-col justify-center gap-3">
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">What Our Customers Say</h2>
          <p className="text-4xl font-extrabold text-navy">4.5/5</p>
          <p className="text-sm text-gray-600">From 72 users</p>
          <a href="https://www.aryadisplayrack.com/" target="_blank" rel="noopener noreferrer" className="text-[15px] font-semibold text-brand">Visit our company website →</a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {reviews.map(([quote, author]) => (
            <figure key={author} className="flex flex-col justify-between gap-3 rounded-2xl border border-gray-200 p-5">
              <blockquote className="text-[15px] text-gray-600">{quote}</blockquote>
              <figcaption className="text-sm font-semibold text-navy">{author}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}