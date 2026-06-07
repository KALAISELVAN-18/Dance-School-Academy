import { Link } from 'react-router-dom'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=1920&q=80)' }}></div>
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <h1>Welcome to Dance Academy</h1>
        <p>Discover the joy of dance with professional instructors</p>
        <div className="hero-buttons">
          <button className="cta-button">Start Your Journey</button>
          <Link to="/register" className="register-button">Register Now</Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
