import React from 'react'
import HeroSection from '../components/HeroSection'
import About from '../components/About'
import WhyChooseUs from '../components/WhyChooseUs'
import MarqueeStrip from '../components/MarqueeStrip'
import Service from '../components/ServiceSection'
import ThoughtAndContact from '../components/ThoughtAndConnect'
import WhoWeAre from '../components/WhoWeAre'

const Home = () => {
  return (
    <>
    <HeroSection/>
    <About/>
    <WhyChooseUs/>
    <MarqueeStrip/>
    <Service/>
    <WhoWeAre/>
    <ThoughtAndContact/>
    </>
  )
}

export default Home