import React from 'react'
import contact_img from '../assets/contact_img.png'
import './Contact.css'
import NewsletterBox from '../components/NewsletterBox'

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="contact-header"><h3>CONTACT US —</h3></div>
      <div className="contact-hero">
        <div className="left"><img src={contact_img} alt="contact"/></div>
        <div className="right">
          <div className="contact-info">
            <h4>Our Store</h4>
            <p>54709 Willms Station<br/>Suite 350, Washington, USA</p>
            <p>Tel: (415) 555-0132<br/>Email: admin@forever.com</p>

            <h4 style={{marginTop:18}}>Careers at Forever</h4>
            <p>Learn more about our teams and job openings.</p>
            <button className="explore-btn">Explore Jobs</button>
          </div>
        </div>
      </div>
         <NewsletterBox/>
    </div>
 
  )
}

export default Contact
