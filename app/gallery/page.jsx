import BgHeader from "@/components/BgHeader"
import GalleryGrid from "@/components/GalleryGrid";
import { gallery } from "@/data/content";

export const revalidate = 60

export default function Gallery() {
  return (
    <main>
     <BgHeader
          title="Gallery"
          eyebrow="Our Journery"
        accent="#f9c32f"
          text="Journey to Success"
          backgroundImage="/products_banner.png"
        />
     <GalleryGrid items={gallery} />
    
    </main>
  )
}