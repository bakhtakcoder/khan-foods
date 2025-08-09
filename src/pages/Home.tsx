import React from 'react'
import Hero from '../components/home/Hero'
import About from '../components/home/About'
import FeaturedMenu from '../components/home/FeaturedMenu'
import Testimonials from '../components/home/Testimonials'
import Stats from '../components/home/Stats'
import CallToAction from '../components/home/CallToAction'

const Home: React.FC = () => {
  return (
    <div className="pt-16 lg:pt-20">
      <Hero />
      <About />
      <FeaturedMenu />
      <Stats />
      <Testimonials />
      <CallToAction />
    </div>
  )
}

export default Home
