import { useState } from 'react'
import { contactAPI } from '../services/api'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await contactAPI.create(formData)
      alert('Thank you for your message! We will get back to you soon.')
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      alert('Error sending message. Please try again.')
      console.error('Contact error:', error)
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Contact Us</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Get in Touch</h3>
            <p><span>📍</span><span>387 Dance Street, Chennai, TamilNadu 600601</span></p>
            <p><span>📞</span><span>6369417662</span></p>
            <p><span>✉️</span><span>danceacademy@gmail.com</span></p>
            <p><span>🕒</span><span>Mon-Sat: 9:00 AM - 9:00 PM</span></p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
            <textarea
              placeholder="Your Message"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              required
            />
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
