import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authAPI } from '../services/api'
import './Login.css'

function Login() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [loginType, setLoginType] = useState('user') // 'user' or 'admin'

  const handleSubmit = async (e) => {
    e.preventDefault()

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address!')
      return
    }

    if (formData.password.length < 8) {
      alert('Password must be at least 8 characters!')
      return
    }

    try {
      const response = loginType === 'admin' 
        ? await authAPI.adminLogin(formData)
        : await authAPI.login(formData)
      
      if (response.token) {
        localStorage.setItem('token', response.token)
        localStorage.setItem('currentUser', JSON.stringify(response.user))
        alert(`Welcome back, ${response.user.fullName}!`)
        
        if (response.user.role === 'admin') {
          navigate('/admin-dashboard')
        } else {
          navigate('/')
        }
      } else {
        alert(response.message || 'Login failed!')
      }
    } catch (error) {
      alert(error.message || 'Login failed! Please try again.')
      console.error('Login error:', error)
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-image">
          <div className="image-overlay">
            <h2>Welcome Back!</h2>
            <p>Continue your dance journey with us</p>
          </div>
        </div>
        <div className="login-box">
          <h1>Welcome Back</h1>
          <p className="login-subtitle">Login to your Dance Academy account</p>

          <div className="login-type-selector">
            <button 
              type="button" 
              className={`type-btn ${loginType === 'user' ? 'active' : ''}`}
              onClick={() => setLoginType('user')}
            >
              User Login
            </button>
            <button 
              type="button" 
              className={`type-btn ${loginType === 'admin' ? 'active' : ''}`}
              onClick={() => setLoginType('admin')}
            >
              Admin Login
            </button>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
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
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <Link to="/forgot-password" className="forgot-password">Forgot Password?</Link>
            </div>

            <button type="submit" className="login-btn">Login</button>
          </form>

          <div className="login-footer">
            <p>Don't have an account? <Link to="/register">Register here</Link></p>
            <Link to="/" className="back-home">← Back to Home</Link>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
