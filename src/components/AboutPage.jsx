import { Link } from 'react-router-dom'
import './AboutPage.css'

function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About Dance School Academy</h1>
        <p>Transforming Lives Through the Art of Dance</p>
      </div>

      <div className="about-content">
        <section className="about-story">
          <h2>Our Story</h2>
          <p>Founded in 2009, Dance School Academy began with a simple vision: to create a space where people of all ages could discover the joy and transformative power of dance. What started as a small studio with just three instructors has grown into a thriving community of dancers, teachers, and dance enthusiasts.</p>
          <p>Over the past 15 years, we've taught thousands of students, from toddlers taking their first steps to adults fulfilling lifelong dreams. Our commitment to excellence, inclusivity, and artistic expression has made us one of the most respected dance academies in the region.</p>
        </section>

        <section className="about-mission">
          <h2>Our Mission</h2>
          <div className="mission-content">
            <div className="mission-card">
              <h3>Excellence in Education</h3>
              <p>We provide world-class dance education that combines technical precision with artistic expression. Our curriculum is designed to challenge and inspire students at every level.</p>
            </div>
            <div className="mission-card">
              <h3>Inclusive Community</h3>
              <p>We believe dance is for everyone. Our academy welcomes students of all backgrounds, abilities, and ages, fostering a supportive environment where everyone can thrive.</p>
            </div>
            <div className="mission-card">
              <h3>Personal Growth</h3>
              <p>Beyond dance technique, we focus on building confidence, discipline, creativity, and lifelong friendships. Dance is a journey of self-discovery and personal development.</p>
            </div>
          </div>
        </section>

        <section className="about-values">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-item">
              <h4>Passion</h4>
              <p>We love what we do and it shows in every class, performance, and interaction.</p>
            </div>
            <div className="value-item">
              <h4>Respect</h4>
              <p>We honor each student's unique journey and create a safe, supportive space for growth.</p>
            </div>
            <div className="value-item">
              <h4>Innovation</h4>
              <p>We continuously evolve our teaching methods and embrace new dance styles and techniques.</p>
            </div>
            <div className="value-item">
              <h4>Excellence</h4>
              <p>We maintain the highest standards in instruction, facilities, and student experience.</p>
            </div>
          </div>
        </section>

        <section className="about-facilities">
          <h2>Our Facilities</h2>
          <p>Our state-of-the-art facility features:</p>
          <ul>
            <li>Five spacious, climate-controlled dance studios with professional flooring</li>
            <li>Advanced sound systems and music equipment in every studio</li>
            <li>Floor-to-ceiling mirrors for optimal technique development</li>
            <li>Clean, modern changing rooms and shower facilities</li>
            <li>Comfortable waiting area with complimentary refreshments</li>
            <li>Ample free parking for students and families</li>
            <li>Fully accessible facilities for students with disabilities</li>
          </ul>
        </section>

        <section className="about-achievements">
          <h2>Achievements & Recognition</h2>
          <div className="achievements-grid">
            <div className="achievement">
              <h3>50+</h3>
              <p>Competition Awards</p>
            </div>
            <div className="achievement">
              <h3>2000+</h3>
              <p>Students Trained</p>
            </div>
            <div className="achievement">
              <h3>15</h3>
              <p>Years of Excellence</p>
            </div>
            <div className="achievement">
              <h3>20+</h3>
              <p>Expert Instructors</p>
            </div>
          </div>
        </section>

        <section className="about-community">
          <h2>Community Involvement</h2>
          <p>We believe in giving back to our community. Dance School Academy regularly participates in:</p>
          <ul>
            <li>Annual charity performances benefiting local organizations</li>
            <li>Free dance workshops for underprivileged youth</li>
            <li>Community events and cultural celebrations</li>
            <li>Scholarship programs for talented students in need</li>
            <li>Partnerships with local schools and community centers</li>
          </ul>
        </section>

        <div className="back-home">
          <Link to="/">← Back to Home</Link>
        </div>             
      </div>
    </div>
  )
}

export default AboutPage
