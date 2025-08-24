import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hero7_section from './components/Hero7_section'
import Hero8_section from './components/Hero8_section'
import Hero9_section from './components/Hero9_section'
import Hero10_section from './components/Hero10_section'
import Hero11_section from './components/Hero11_section'
import Hero12_section from './components/Hero12_section'
import Footer_section from './components/Footer_section'
import Background from './components/Background/Background'
import Contact from './components/Contact/Contact'
import Story from './components/Story/Story'
import Order from './components/Order/Order'
import Menu from './components/Menu/Menu'
import Record from './components/Record/Record'
function App() {
  

  return (
    <>
    <Background/>
    <Contact/> 
     <Story/>
    <Order/>
    <Menu/>
    <Record/>
    <Hero7_section/>
    <Hero8_section/>
    <Hero9_section/>
    <Hero10_section/>
    <Hero11_section/>
    <Hero12_section/>
    <Footer_section/> 
    </>
  )
}

export default App
