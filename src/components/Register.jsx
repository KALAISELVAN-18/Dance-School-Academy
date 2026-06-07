import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authAPI } from '../services/api'
import './Register.css'

function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()

    const nameRegex = /^[a-zA-Z\s]{2,50}$/
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    const phoneRegex = /^[0-9]{10}$/
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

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

    if (!passwordRegex.test(formData.password)) {
      alert('Password must be at least 8 characters with uppercase, lowercase, number, and special character!')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    console.log('Form submitted with data:', formData)
    
    try {
      const userData = {
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password
      }
      
      console.log('About to call authAPI.register with:', userData)
      const response = await authAPI.register(userData)
      console.log('Got response from authAPI.register:', response)
      
      if (response.token) {
        console.log('Registration successful, navigating to login')
        alert('Registration successful! Please login.')
        navigate('/login')
      } else {
        console.log('Registration failed, no token received')
        alert(response.message || 'Registration failed!')
      }
    } catch (error) {
      console.log('Registration caught error:', error)
      alert('Registration failed! Please try again.')
      console.error('Registration error:', error)
    }
  }

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-image">
          <div className="image-overlay">
            <h2>Join Our Dance Family!</h2>
            <p>Start your amazing dance journey today</p>
          </div>
        </div>
        <div className="register-box">
          <h1>Join Us Today</h1>
          <p className="register-subtitle">Create your Dance Academy account</p>

          <form onSubmit={handleSubmit} className="register-form">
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
              <label>Password</label>
              <input
                type="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                required
              />
            </div>

            <div className="form-checkbox">
              <label>
                <input type="checkbox" required />
                <span>I agree to the <Link to="/privacy-policy">Terms & Conditions</Link></span>
              </label>
            </div>

            <button type="submit" className="register-btn">Register</button>
          </form>

          <div className="register-footer">
            <p>Already have an account? <Link to="/login">Login here</Link></p>
            <Link to="/" className="back-home">← Back to Home</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
