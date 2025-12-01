import React from 'react'
import about_img from '../assets/about_img.png'
import './About.css'

const About = () => {
  return (
    <div className="about-page">
      <div className="about-header">
        <h2>ABOUT US —</h2>
      </div>

      <div className="about-hero">
        <div className="left">
          <img src={about_img} alt="about" />
        </div>
        <div className="right">
          <p>
            Forever was born out of a passion for innovation and a desire to revolutionize the way people shop online. Our journey began with a simple idea: to provide a platform where customers can easily discover, explore, and purchase a wide range of products from the comfort of their homes.
          </p>

          <p className="about-mission"><strong>Our Mission</strong><br/>Our mission at Forever is to empower customers with choice, convenience, and confidence. We're dedicated to providing a seamless shopping experience that exceeds expectations, from browsing and ordering to delivery and beyond.</p>
        </div>
      </div>

      <div className="why"><h3 style={{marginTop:30,color:'#374151'}}>WHY <strong>CHOOSE US</strong> —</h3>
      <div className="choose-row">
        <div className="choose-card">
          <h4>Quality Assurance:</h4>
          <p>We meticulously select and vet each product to ensure it meets our stringent quality standards.</p>
        </div>
        <div className="choose-card">
          <h4>Convenience:</h4>
          <p>With our user-friendly interface and hassle-free ordering process, shopping has never been easier.</p>
        </div>
        <div className="choose-card">
          <h4>Exceptional Customer Service:</h4>
          <p>Our team of dedicated professionals is here to assist you the way, ensuring your satisfaction is our top priority.</p>
        </div>
      </div>
      </div>
    </div>
  )
}

export default About
