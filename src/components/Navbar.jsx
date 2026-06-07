import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}')
    if (user.fullName) {
      setCurrentUser(user)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    setCurrentUser(null)
    window.location.reload()
  }

  return (
    <nav className="navbar-sticky">
      <div className="logo">Dance Academy</div>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </button>
      <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <li><a href="/" onClick={() => setMenuOpen(false)}>Home</a></li>
        <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
        <li><Link to="/all-classes" onClick={() => setMenuOpen(false)}>Classes</Link></li>
        <li><Link to="/events" onClick={() => setMenuOpen(false)}>Events</Link></li>
        <li><a href="#schedule" onClick={() => setMenuOpen(false)}>Schedule</a></li>
        <li><a href="#instructors" onClick={() => setMenuOpen(false)}>Instructors</a></li>
        <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        {currentUser ? (
          <li className="user-greeting">
            <span>Hi, {currentUser.fullName}</span>
            <button onClick={handleLogout} className="logout-link">Logout</button>
          </li>
        ) : (
          <li><Link to="/login" onClick={() => setMenuOpen(false)} className="login-btn">Login</Link></li>
        )}
      </ul>
      {menuOpen && <div className="menu-overlay" onClick={() => setMenuOpen(false)}></div>}
    </nav>
  )
}

export default Navbar
