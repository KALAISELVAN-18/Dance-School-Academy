import { useState } from 'react'
import './Testimonials.css'

function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Jessica Martinez',
      role: 'Ballet Student',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
      text: 'This dance academy transformed my life! The instructors are incredibly talented and supportive. I went from a complete beginner to performing on stage in just 6 months.',
      rating: 5,
      class: 'Ballet Fundamentals'
    },
    {
      id: 2,
      name: 'Marcus Thompson',
      role: 'Hip Hop Enthusiast',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
      text: 'The hip hop classes here are authentic and challenging. Mike Chen is an amazing instructor who really understands street culture and brings that energy to every class.',
      rating: 5,
      class: 'Hip Hop Basics'
    },
    {
      id: 3,
      name: 'Emily Chen',
      role: 'Contemporary Dancer',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
      text: 'The contemporary classes helped me express myself in ways I never thought possible. Emma Davis creates such a safe and creative environment for exploration.',
      rating: 5,
      class: 'Contemporary Flow'
    },
    {
      id: 4,
      name: 'David Rodriguez',
      role: 'Salsa Dancer',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
      text: 'Carlos brings such passion and authenticity to his Latin dance classes. I feel connected to the culture and music in every session. Absolutely incredible!',
      rating: 5,
      class: 'Salsa Basics'
    }
  ]

  const stats = [
    { number: '500+', label: 'Happy Students' },
    { number: '15+', label: 'Expert Instructors' },
    { number: '25+', label: 'Dance Styles' },
    { number: '98%', label: 'Success Rate' }
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        {/* Stats Section */}
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        <h2>What Our Students Say</h2>
        
        {/* Testimonials Carousel */}
        <div className="testimonials-carousel">
          <button className="carousel-btn prev" onClick={prevTestimonial}>‹</button>
          
          <div className="testimonial-card">
            <div className="testimonial-content">
              <div className="stars">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <span key={i} className="star">★</span>
                ))}
              </div>
              <p className="testimonial-text">"{testimonials[currentTestimonial].text}"</p>
              <div className="testimonial-author">
                <img 
                  src={testimonials[currentTestimonial].image} 
                  alt={testimonials[currentTestimonial].name}
                  className="author-image"
                />
                <div className="author-info">
                  <h4>{testimonials[currentTestimonial].name}</h4>
                  <p>{testimonials[currentTestimonial].role}</p>
                  <span className="class-taken">{testimonials[currentTestimonial].class}</span>
                </div>
              </div>
            </div>
          </div>
          
          <button className="carousel-btn next" onClick={nextTestimonial}>›</button>
        </div>

        {/* Testimonial Dots */}
        <div className="testimonial-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentTestimonial ? 'active' : ''}`}
              onClick={() => setCurrentTestimonial(index)}
            />
          ))}
        </div>


      </div>
    </section>
  )
}

export default Testimonials