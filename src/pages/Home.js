import React from 'react'
import { Link } from 'react-router-dom'
import bannerImage from '../assets/apartment3.jpg'
import '../styles/Home.css'

function Home() {
  return (
    <div className="home" style={{ backgroundImage: `url(${bannerImage})`}} >
       <div className='headerContainer'>
           <h1>Nedu's Luxury Apartments</h1>
           <p>where comfort meets luxury and home is truly home...</p>
           <Link to="/menu">
               <button>Book Now</button>
           </Link>
       </div>
    </div>
  )
}

export default Home
