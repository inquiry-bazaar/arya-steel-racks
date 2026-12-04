import CTABanner from "@/components/CTABanner";
import BgHeader from "@/components/BgHeader";
import ContactSection from "@/components/ContactSection";
import Map from "@/components/Map";


export const metadata = {
  title: "Display Steel Rack Price & Free Quote | Arya Insulation",
  description:
    "Call or WhatsApp +91 85879 01795 for display steel rack prices and a free quote. Factory in Najafgarh, Delhi. Typical delivery in 7 to 10 days, across India.",
};

export default function Contact() {
  return (
    <main>
 <BgHeader
  title="Contact Us"
  eyebrow="Know more about us"
  accent="#f97316"
  text="Display racks, counters, trolleys and baskets built for supermarkets, garment stores and retail shops. Pick a category or scroll through everything."
  backgroundImage="/products_banner_.webp"
  breadcrumbs={[
    { label: "Home", href: "/" },
    { label: "Contact" },     
  ]}
/>
  <ContactSection/>
  <Map/>
      <CTABanner/>
    </main>
  );
}
