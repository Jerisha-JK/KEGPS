import React from 'react'
import SchemesHero from '../Section/Schemes/SHero/Shero'

import CTASection from '../Section/Home/CTA/Cta'
import List from '../Section/Schemes/List/List'
import FAQ from '../Section/Schemes/SFaq/Faq'

const Schemes = () => {
  return (
    <div>

        <SchemesHero/>
        <List/>
        <CTASection/>
        <FAQ/>
    </div>
  )
}

export default Schemes