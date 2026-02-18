import React from 'react'
import AboutImage from '../assets/apartment.jpg'
import '../styles/About.css'

function About() {
  return (
    <div className='about'>
         <div className='aboutTop' style={{ backgroundImage: `url(${AboutImage})`}}></div>
         <div className='aboutBottom'>
          <h1>ABOUT US</h1>
          <p> At Nedu's Luxury Apartments, we believe that traveling shouldn't mean leaving the comforts of home behind. Founded in 2020, our journey started with a simple goal: to create a space where guests can truly unwind, whether they’re here for a weekend getaway or a month-long stay.

<br/> <br/> Every one of our apartments is hand-picked and thoughtfully designed to blend modern luxury with a soulful, "lived-in" feel. From high-speed Wi-Fi for your remote work needs to the softest linens for a perfect night's sleep, we’ve obsessed over the details so you don’t have to.

<br/> <br/> We aren't just a rental service; we are your local guides and your biggest supporters during your stay. Welcome home. </p>
         </div>
    </div>
  )
}

export default About
