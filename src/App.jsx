import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Team from './sections/Teams'
import Services from './sections/Services'
import CtaSection from './sections/CtaSection'
import CaseStudies from './sections/CaseStudies'
import WorkingProcess from './sections/WorkingProcess'

import Testimonials from './sections/Testimonials'
import ContactSection from './sections/ContactSection'
import Footer from './sections/Footer'

function App() {
  

  return (
    <>
    <Navbar />
    <Hero />
    <Services />
    <CtaSection />
    <CaseStudies />
    <WorkingProcess />
    <Team />
    <Testimonials />
    <ContactSection />
     <Footer /> 
    </>
    
  )
}

export default App
