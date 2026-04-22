import { useState } from 'react'

import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Home from './Pages/Home'
import { Route, Routes } from 'react-router'
import Footer from './Components/Footer/Footer'
import About from './Pages/About'
import Services from './Pages/Services'
import Training from './Pages/Training'
import Enroll from './Section/Training/Enroll Form/Enroll'
import Schemes from './Pages/Schemes'
import Contact from './Pages/Contact'
import Join from './Section/Home/Join Now/Join'
import ScrollToTop from './Components/ScrollUp/Scroll'



function App() {
 

  return (
    <>

   <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/services" element={<Services/>} />
        <Route path="/training" element={<Training/>} />
        <Route path="/enroll" element={<Enroll/>} />
        <Route path="/schemes" element={<Schemes/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/join" element={<Join/>} />
       

      </Routes>
        {/* <ScrollToTopButton/> */}
<ScrollToTop/>
      <Footer/>
      
    </>
  )
}

export default App
