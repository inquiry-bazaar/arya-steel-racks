import BgHeader from '@/components/BgHeader'
import Areas from '@/components/gurgaon/Areas'
import BrandStands from '@/components/gurgaon/BrandStands'
import Faq from '@/components/gurgaon/FAQ'
import FinalCta from '@/components/gurgaon/FinalCta'
import Finishes from '@/components/gurgaon/Finishes'
import Hero from '@/components/gurgaon/Hero'
import PlanningGuide from '@/components/gurgaon/PlanningGuide'
import Prices from '@/components/gurgaon/Prices'
import Projects from '@/components/gurgaon/Projects'
import Reviews from '@/components/gurgaon/Reviews'
import StoreTypes from '@/components/gurgaon/StoreTypes'
import TrustStrip from '@/components/gurgaon/TrustStrip'
import React from 'react'

export default function Gurgaon() {
  return (
    <>
   <BgHeader
       title="Retail Display In Gurgaon"
       eyebrow=""
       accent="#f97316"
       text="Know the process of our racks in Gurgaon."
       backgroundImage="/products_banner.png"
       breadcrumbs={[
         { label: "Home", href: "/" },
         { label: "Retail Display In Gurgaon",  href: "/retail-display-in-gurgaon"},     
       ]}
     />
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
