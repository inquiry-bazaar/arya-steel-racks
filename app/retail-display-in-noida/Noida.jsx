import CityHeader from '@/components/CityHeader'
import Areas from '@/components/noida/Areas'
import BuyingGuide from '@/components/noida/BuyingGuide'
import ContactCta from '@/components/noida/ContactCta'
import Faqs from '@/components/noida/Faq'
import Hero from '@/components/noida/Hero'
import NearbyCities from '@/components/noida/NearbyCities'
import OpeningChecklist from '@/components/noida/OpeningChecklist'
import Packages from '@/components/noida/Packages'
import PlanningTips from '@/components/noida/PlanningTips'
import Products from '@/components/noida/Products'
import Projects from '@/components/noida/Projects'
import Reviews from '@/components/noida/Reviews'
import TrustStats from '@/components/noida/TrustStats'
import React from 'react'

export default function Delhi() {
  return (
    <>
   <CityHeader
       title="Retail Display In Noida"
       eyebrow=""
       accent="#f97316"
       text="Know the process of our racks in Noida."
       backgroundImage="/products_banner_.webp"
       breadcrumbs={[
         { label: "Home", href: "/" },
         { label: "Retail Display In Noida",  href: "/retail-display-in-noida"},     
       ]}
     />
     <Products/>
      <Hero />
      <TrustStats />
      <Packages />
      <OpeningChecklist />
      <BuyingGuide/>
      <Areas />
       
      <PlanningTips />
      <Projects />
      <Reviews />
      <Faqs />
      <ContactCta />
      <NearbyCities />
    </>
  )
}
