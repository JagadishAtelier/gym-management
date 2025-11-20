import AboutSection from '@/components/AboutSection'
import CommunitiesSection from '@/components/CommunitiesSection'
import HeroSection from '@/components/HeroSection'
import ScrollTextSection from '@/components/ScrollTextSection'
import React from 'react'

function Home() {
  return (
    <div>
        <HeroSection/>
        <CommunitiesSection/>
        <AboutSection/>
        <ScrollTextSection/>
    </div>
  )
}

export default Home