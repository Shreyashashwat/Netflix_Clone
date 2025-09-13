import React from 'react'
import './Footer.css'
import youtube_icon from '../../netflix-assets/youtube_icon.png'
import twitter_icon from '../../netflix-assets/twitter_icon.png'
import facebook_icon from '../../netflix-assets/facebook_icon.png'
import instagram_icon from '../../netflix-assets/instagram_icon.png'


const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-icon">
        <img src={facebook_icon} alt="" />
        <img src={instagram_icon} alt="" />
        <img src={twitter_icon} alt="" />
        <img src={youtube_icon} alt="" />
      </div>
      <ul>
        <li>Audio Description</li>
         <li>Help Center</li>
          <li>Gift Cards</li>
           <li>Media Center</li>
            <li>Jobs</li>
             <li>Terms of Use</li>
             <li>Legal Notice</li>
             <li>Privacy</li>
      </ul>
      <p className='copyright'>© 1992-2003 Netflix.inc.</p>
    </div>
  )
}

export default Footer
