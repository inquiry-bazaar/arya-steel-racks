const rows = [
  ["Shirts, kurtis and dresses", "Wall channel system with hanging rails", "Full outfits hang at eye level, and rails swap for shelves when the season changes"],
  ["Folded jeans and t-shirts", "Wall shelving + centre display table", "Stacks by size stay neat and easy to browse"],
  ["Shoes and bags", "Slanted shoe shelves on wall panels", "Angled shelves turn each pair towards the customer"],
  ["Medicines and health products", "Medical store wall rack with adjustable shelves", "Closely spaced shelves keep many small packs sorted and easy to reach"],
  ["Cosmetics and perfumes", "Glass-shelf display unit with lights", "Lit glass shelves make small premium products stand out"],
  ["Gifts, toys and stationery", "Island display unit or tiered stand", "Customers see and pick up products from every side"],
  ["Packaged groceries", "Wall rack + double sided gondola", "Adjustable shelves fit boxes of every height"],
];

export default function BuyingGuide() {
  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="section-pad py-12 sm:py-[72px]">
        <span className="eyebrow">Buying guide</span>
        <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Which Display Rack for Which Product?</h2>
        <p className="mt-3 text-[17px] text-gray-600">
          The right display sells more of the same stock. Here&apos;s what we usually suggest to Noida shop owners.
        </p>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full min-w-[620px] text-left text-[15px]">
            <thead>
              <tr className="border-b-2 border-brand text-navy">
                <th scope="col" className="px-4 py-3">What you sell</th>
                <th scope="col" className="px-4 py-3">Best display</th>
                <th scope="col" className="px-4 py-3">Why</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {rows.map(([product, display, why]) => (
                <tr key={product}>
                  <td className="px-4 py-3 font-semibold text-navy">{product}</td>
                  <td className="px-4 py-3">{display}</td>
                  <td className="px-4 py-3 text-gray-600">{why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}