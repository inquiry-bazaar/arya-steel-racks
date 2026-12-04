import CityHeader from '@/components/CityHeader'
import Areas from '@/components/gurgaon/Areas'
import BrandStands from '@/components/gurgaon/BrandStands'
import Faq from '@/components/gurgaon/FAQ'
import FinalCta from '@/components/gurgaon/FinalCta'
import Finishes from '@/components/gurgaon/Finishes'
import Hero from '@/components/gurgaon/Hero'
import PlanningGuide from '@/components/gurgaon/PlanningGuide'
import Prices from '@/components/gurgaon/Prices'
import Products from '@/components/gurgaon/Products'
import Projects from '@/components/gurgaon/Projects'
import Reviews from '@/components/gurgaon/Reviews'
import StoreTypes from '@/components/gurgaon/StoreTypes'
import TrustStrip from '@/components/gurgaon/TrustStrip'
import React from 'react'

export default function Gurgaon() {
  return (
    <>
   <CityHeader
       title="Retail Display In Gurgaon"
       eyebrow=""
       accent="#f97316"
       text="Know the process of our racks in Gurgaon."
       backgroundImage="/products_banner_.webp"
       breadcrumbs={[
         { label: "Home", href: "/" },
         { label: "Retail Display In Gurgaon",  href: "/retail-display-in-gurgaon"},     
       ]}
     />
     <Products/>
      <Hero />
      <TrustStrip />
      <StoreTypes />
       
      <Finishes />
      <BrandStands />
      <Prices />
      <Areas />
      <Projects />
      <PlanningGuide />
      <Reviews />
      <Faq />
      <FinalCta />
    </>
  )
}
