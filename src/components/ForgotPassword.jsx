import { useState } from 'react'
import { Link } from 'react-router-dom'
import './ForgotPassword.css'

function ForgotPassword() {
  const [email, setEmail] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address!')
      return
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      
      const data = await response.json()
      if (response.ok) {
        alert('Password reset link has been sent to your email!')
        setEmail('')
      } else {
        alert(data.message || 'Email not found! Please register first.')
      }
    } catch (error) {
      alert('Error sending reset link. Please try again.')
    }
  }

  return (
    <div className="forgot-password-page">
      <div className="forgot-password-container">
        <div className="forgot-password-image">
          <div className="image-overlay">
            <h2>Reset Your Password</h2>
            <p>We'll help you get back to dancing</p>
          </div>
        </div>
        <div className="forgot-password-box">
          <h1>Forgot Password?</h1>
          <p className="forgot-password-subtitle">Enter your email to reset your password</p>

          <form onSubmit={handleSubmit} className="forgot-password-form">
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="reset-btn">Send Reset Link</button>
          </form>

          <div className="forgot-password-footer">
            <p>Remember your password? <Link to="/login">Login here</Link></p>
            <Link to="/" className="back-home">← Back to Home</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
