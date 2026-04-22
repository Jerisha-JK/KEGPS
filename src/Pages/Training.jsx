import React from 'react'
import TrainingHero from '../Section/Training/Training Hero/HTrain'
import Courses from '../Section/Training/Courses/Course'
import Enroll from '../Section/Training/Enroll Form/Enroll'
import Process from '../Section/Training/Process/Process'
import WhyChoose from '../Section/Training/Why/Why'
import TrainingFAQ from '../Section/Training/TFAQ/TFaq'

const Training = () => {
  return (
    <div>

        <TrainingHero/>
        <Courses/>
        <Process/>
        <WhyChoose/>
        <TrainingFAQ/>
        {/* <Enroll/> */}
    </div>
  )
}

export default Training