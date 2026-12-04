import CityHeader from '@/components/CityHeader'
import Areas from '@/components/delhi/Areas'
import ContactCta from '@/components/delhi/ContactCta'
import DeliveryPromise from '@/components/delhi/DeliveryPromise'
import Faqs from '@/components/delhi/Faqs'
import HeroLeadForm from '@/components/delhi/HeroLeadForm'
import HowItWorks from '@/components/delhi/HowItWorks'
import NearbyCities from '@/components/delhi/NearbyCities'
import PlanningTips from '@/components/delhi/PlanningTips'
import PriceList from '@/components/delhi/PriceList'
import Products from '@/components/delhi/Products'
import Projects from '@/components/delhi/Projects'
import Reviews from '@/components/delhi/Reviews'
import Stats from '@/components/delhi/Stats'
import WhyShopOwnersSwitch from '@/components/delhi/WhyShopOwnersSwitch'
import React from 'react'

export default function Delhi() {
  return (
    <>
   <CityHeader
       title="Retail Display In Delhi"
       eyebrow=""
       accent="#f97316"
       text="Know the process of our racks in Delhi."
       backgroundImage="/products_banner_.webp"
       breadcrumbs={[
         { label: "Home", href: "/" },
         { label: "Retail Display In Delhi",  href: "/retail-display-in-delhi"},     
       ]}
     />
     <Products/>
    <HeroLeadForm/>
    <Stats/>
    <WhyShopOwnersSwitch/>
     <Areas/>
     
     {/* <PopularRacks/> */}
     <PriceList/>
     <DeliveryPromise/>
     <HowItWorks/>
     <Projects/>
     <PlanningTips/>
     <Reviews/>
     <Faqs/>
     <ContactCta/>
     <NearbyCities/>
    </>
  )
}
