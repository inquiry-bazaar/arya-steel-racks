import BgHeader from "@/components/BgHeader";
import GalleryGrid from "@/components/GalleryGrid";

export const revalidate = 60;

export default function Gallery() {
  return (
    <main>
      <BgHeader
        title="Gallery"
        eyebrow="Our Journey"
        accent="#f9c32f"
        text="A closer look at the racks we build and the spaces we transform"
        backgroundImage="/products_banner_.webp"
      />
      <GalleryGrid />
    </main>
  );
}