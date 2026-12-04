import ProductCard from "@/components/ProductCard";
import CategorySlider from "@/components/CategorySlider";
import { catalogue } from "@/data/products";
import BgHeader from "./BgHeader";

export default function Category({ category }) {
  const items = catalogue.filter((p) => p.category === category.name);

  // the filter lists this category's products
  const productLinks = items.map((p) => ({
    slug: p.slug,
    name: p.name ?? p.title,
  }));

  return (
    <main className="overflow-x-clip">
      <BgHeader
        title={category.name}
        eyebrow="Need a bulk Order for this product"
        accent="#f97316"
        text="Display racks, counters, trolleys and baskets built for supermarkets, garment stores and retail shops. Pick a product or scroll through everything."
        backgroundImage="/products_banner_.webp"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: category.name, href: `/${category.slug}` },
        ]}
      />

      <CategorySlider grouped={productLinks} type="products" />

      <section className="bg-soft pb-28 pt-4 md:pb-20">
        <div className="section-pad">
          <h1 className="mt-4 text-[34px] font-extrabold tracking-tight sm:text-[40px]">
            <span className="text-brand">{category.name}</span>
          </h1>
          <p className="mt-2 text-[15px] text-navy/70">
            {items.length} {items.length === 1 ? "product" : "products"}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((p) => (
              <div key={p.slug} id={p.slug} className="grid scroll-mt-32 md:scroll-mt-36">
                <ProductCard p={p} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}