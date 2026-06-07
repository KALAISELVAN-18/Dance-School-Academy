import { useState } from 'react'
import { useParams, useLocation, Link } from 'react-router-dom'
import { registrationAPI } from '../services/api'
import './ClassRegister.css'

function ClassRegister() {
  const { classId } = useParams()
  const location = useLocation()
  const className = location.state?.className || 'Dance Class'
  const [isRegistered, setIsRegistered] = useState(false)

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    age: '',
    experience: 'beginner',
    preferredSchedule: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()

    const nameRegex = /^[a-zA-Z\s]{2,50}$/
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phoneRegex = /^[0-9]{10}$/

    if (!nameRegex.test(formData.fullName)) {
      alert('Full name must be 2-50 characters and contain only letters!')
      return
    }

    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address!')
      return
    }

    if (!phoneRegex.test(formData.phone)) {
      alert('Phone number must be exactly 10 digits!')
      return
    }

    if (formData.age < 3 || formData.age > 100) {
      alert('Please enter a valid age between 3 and 100!')
      return
    }

    try {
      const registrationData = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        age: formData.age,
        experienceLevel: formData.experience,
        preferredSchedule: formData.preferredSchedule,
        className: className,
        classId: classId
      }
      
      await registrationAPI.create(registrationData)
      setIsRegistered(true)
    } catch (error) {
      alert('Registration failed! Please try again.')
      console.error('Registration error:', error)
    }
  }

  if (isRegistered) {
    return (
      <div className="class-register-page">
        <div className="success-container">
          <div className="success-animation">
            <div className="checkmark">
              <div className="checkmark-circle"></div>
              <div className="checkmark-stem"></div>
              <div className="checkmark-kick"></div>
            </div>
          </div>
          <div className="success-content">
            <h1 className="success-title">Congratulations! </h1>
            <p className="success-message">You have successfully registered for <span className="class-highlight">{className}</span> class</p>
            <div className="success-details">
              <p> Welcome to Dance School Academy!</p>
              <p>A confirmation email will be sent shortly</p>
              <p>We'll contact you with class schedule details</p>
            </div>
            <div className="success-buttons">
              <Link to="/" className="home-btn">Back to Home</Link>
              <button onClick={() => setIsRegistered(false)} className="register-another-btn">Register Another Class</button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="class-register-page">
      <div className="class-register-container">
        <div className="class-register-image">
          <div className="image-overlay">
            <h2>Register for {className}</h2>
            <p>Start your dance journey with us today!</p>
          </div>
        </div>
        <div className="class-register-box">
          <h1>Class Registration</h1>
          <p className="class-register-subtitle">Fill in your details to join {className}</p>

          <form onSubmit={handleSubmit} className="class-register-form">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Age</label>
              <input
                type="number"
                placeholder="Enter your age"
                value={formData.age}
                onChange={(e) => setFormData({...formData, age: e.target.value})}
                required
                min="3"
                max="100"
              />
            </div>

            <div className="form-group">
              <label>Experience Level</label>
              <select
                value={formData.experience}
                onChange={(e) => setFormData({...formData, experience: e.target.value})}
                required
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>

            <div className="form-group">
              <label>Preferred Schedule</label>
              <select
                value={formData.preferredSchedule}
                onChange={(e) => setFormData({...formData, preferredSchedule: e.target.value})}
                required
              >
                <option value="">Select a time slot</option>
                <option value="morning">Morning (9 AM - 12 PM)</option>
                <option value="afternoon">Afternoon (2 PM - 5 PM)</option>
                <option value="evening">Evening (6 PM - 9 PM)</option>
              </select>
            </div>

            <button type="submit" className="submit-btn">Complete Registration</button>
          </form>

          <div className="class-register-footer">
            <Link to="/" className="back-home">← Back to Home</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ClassRegister
