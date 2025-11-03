import React from 'react'
import '../componentStyles/Footer.css'
import {Phone, Mail, GitHub, LinkedIn, YouTube, Instagram} from "@mui/icons-material"

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Section1 */}
        <div className="footer-section contact">
          <h3>Contact Us</h3>
          <p><Phone fontSize="small"/>Phone: +91 458 546 6666</p>
          <p><Mail fontSize="small" />Email: vendure.auth@gmail.com</p>
        </div>
        {/* Section2 */}
        <div className="footer-section social">
        <h3>Follow Us</h3>
        <div className="social-links">
          <a href="" target='blank'><GitHub className='social-icon' /></a>
          <a href="" target='blank'><LinkedIn className='social-icon' /></a>
          <a href="" target='blank'><YouTube className='social-icon' /></a>
          <a href="" target='blank'><Instagram className='social-icon' /></a>
        </div>
        </div>
        {/* Section3 */}
        <div className="footer-section about">
          <h3>About</h3>
          <p>I am a passinate computer science student. Love to explore new things.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; Om prakash Adhikari - All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer