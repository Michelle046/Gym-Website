import React, { useState } from 'react'
import Logo from "../../assets/Logo.png";
import '../../App.css'

const Navbar = () => {
  const [open, setOpen] =useState (false);
  return (
      <nav className='Header' >
        <div className='head'>
          <img src={Logo} alt="Logo" />
          <ul className={`nav-links ${open ? 'open' : ''}`}>
            <li><a href='#' onClick={() => setOpen(false)}>Home</a></li>
            <li><a href='#programs'onClick={() => setOpen(false)}>Programs</a></li>
            <li><a href='#aboutus'onClick={() => setOpen(false)}>About Us</a></li>
            <li><a href='#pricing'onClick={() => setOpen(false)}>Pricing</a></li>
            <li><a href='#testimonials'onClick={() => setOpen(false)}>Testimonials</a></li>
            <li><a href='#contactus'onClick={() => setOpen(false)}>Contact Us</a></li>
          </ul>
          <li>
            <button className='btn-2'>Join Now</button>
          </li>
          <button className={`Hamburger ${open ? 'open' : ''}`}onClick={() => setOpen(!open)}
            aria-label="Toggle menu">
              <span/><span/><span/>
          </button>
          
          
        </div>
      </nav>
  )
}

export default Navbar