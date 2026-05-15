import { useState } from 'react'
import '././App.css'
import Navbar from './components/Nav/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'
import Programs from './components/Pages/Programs.jsx'

function App() { 

  return (
    <>
  <section>
    <Navbar />
    <Hero /> 
    <Programs/>
  </section>
    </>
  )
}

export default App
