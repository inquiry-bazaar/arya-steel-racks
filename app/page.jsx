import Hero from "@/components/Hero";
import Products from "@/components/Products";
import WhyChooseUs from "@/components/WhyChooseUs";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import Industries from "@/components/Industries";
import ProductCatalog from "@/components/ProductCatalog";
import CTABanner from "@/components/CTABanner";
import VideoShorts from "@/components/VideoShorts";
import AboutUs from "@/components/AboutUs";
import DelhiRackPriceSection from "@/components/DelhiRackPriceSection";

export const metadata = {
  title: "Display Steel Rack Manufacturer in India | Arya Insulation",
  description: "Display steel rack manufacturer with an in-house unit in Delhi. Powder-coated racks for supermarket, garment, medical and mobile shops. Pan-India supply.",
};

export default function Home() {
  return (
    <main>
      <Hero />
      <Products />
      <AboutUs/>
      <ProductCatalog />
      <WhyChooseUs />
      <VideoShorts/>
      <Testimonials/>
      <Industries/>
      <DelhiRackPriceSection/>
      <Process /> 
      <FAQ />
      <CTABanner/>
    </main>
  );
}
