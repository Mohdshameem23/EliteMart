import React from 'react'
import './NewsletterBox.css'
const NewsletterBox = () => {
  return (
    <div className='newsletter-box'>
    <div className='newsletter-text'>
        <h2>Subscribe now & get 20% off</h2>
        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
    </div>
    <form className='newsletter-form'> 
<input type="email" placeholder='Enter your email ' />
<button type="submit">Subscribe</button>
    </form>
      
    </div>
  )
}

export default NewsletterBox
