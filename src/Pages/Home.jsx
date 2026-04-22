import React from 'react'
import Hero from '../Section/Home/Hero/Hero'
import HowItWorks from '../Section/Home/Works/Works'
import KeyServices from '../Section/Home/Key Services/Key'
import GoalSection from '../Section/Home/Goal/Goal'
import AboutSection from '../Section/Home/About/About'
import CTASection from '../Section/Home/CTA/Cta'


const Home = () => {
  return (
    <div>
   
   <Hero/>
   {/* <AboutSection/> */}
    <KeyServices/>
    <HowItWorks/>
   <GoalSection/>
   <CTASection/>
   
    </div>
  )
}

export default Home