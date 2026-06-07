import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Dance School Academy</h3>
          <p>Inspiring dancers of all ages and skill levels to express themselves through the art of movement.</p>
          <div className="social-links">
            <span>Facebook</span>
            <span>Instagram</span>
            <span>Twitter</span>
            <span>YouTube</span>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#schedule">Schedule</a></li>
            <li><a href="#instructors">Instructors</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Legal</h4>
          <ul>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Classes</h4>
          <ul>
            <li><a href="#classes">Ballet</a></li>
            <li><a href="#classes">Hip Hop</a></li>
            <li><a href="#classes">Contemporary</a></li>
            <li><a href="#classes">Jazz</a></li>
            <li><a href="#classes">Salsa</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <ul className="contact-info">
            <li><span>📍</span><span>396 Dance Street, Chennai, TamilNadu 600601</span></li>
            <li><span>📞</span><span>6369417662</span></li>
            <li><span>✉️</span><span>danceacademy@gmail.com</span></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Dance School Academy. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
