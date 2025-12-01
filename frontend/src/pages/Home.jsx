import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../hero/hero'
import NewsletterBox from '../components/NewsletterBox'
import Footer from '../components/Footer'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'
import OurPolicy from '../components/OurPolicy'

const Home = () => {
  return (
    <>
     
      <Hero/> 
         <LatestCollection/>
         <BestSeller/>
         <OurPolicy/>
      <NewsletterBox/>
   
      {/* <Footer /> */}
    </>
  )
}

export default Home
