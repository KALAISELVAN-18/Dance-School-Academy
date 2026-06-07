import { Link } from 'react-router-dom'
import './About.css'

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>About Us</h2>
        <p>Dance Academy has been inspiring dancers for over 15 years. We offer a welcoming environment where students of all ages and skill levels can explore their passion for dance.</p>
        <div className="features">
          <div className="feature">
            <h3>Professional Training</h3>
            <p>Learn from experienced instructors</p>
          </div>
          <div className="feature">
            <h3>Award Winning</h3>
            <p>Recognized excellence in dance education</p>
          </div>
          <div className="feature">
            <h3>Community</h3>
            <p>Join a supportive dance family</p>
          </div>
        </div>
        <div className="about-button-container">
          <Link to="/about" className="know-more-button">Know More</Link>
        </div>
      </div>
    </section>
  )
}

export default About
