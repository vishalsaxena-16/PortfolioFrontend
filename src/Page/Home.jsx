import React from 'react'
import HeroSection from "../components/home/HeroSection"
import ServicesCategories from '../components/home/ServicesCategories'
import Transform from '../components/home/Transform'
import Partner from '../components/home/Partners'

const Home = () => {
  return (
    <div>
      <HeroSection />
      <Partner />
      <ServicesCategories />
      <Transform />
    </div>
  )
}

export default Home