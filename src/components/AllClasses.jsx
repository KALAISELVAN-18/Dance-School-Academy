import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { classAPI } from '../services/api'
import './AllClasses.css'

function AllClasses() {
  const [allClasses, setAllClasses] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedClass, setSelectedClass] = useState(null)
  const [showModal, setShowModal] = useState(false)

  const defaultClasses = [
    {
      name: 'Ballet',
      description: 'Master the elegance and precision of classical ballet. Learn fundamental positions, graceful movements, and develop strength, flexibility, and poise through traditional ballet techniques.',
      image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=400&q=80',
      level: 'All Levels',
      duration: '60 min'
    },
    {
      name: 'Hip Hop',
      description: 'Express yourself through urban street dance culture. Learn popping, locking, breaking, and freestyle moves while building confidence and rhythm in this high-energy class.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-tTufE2yPGS3vU5CkOBF5hmO3e4dR5XAuzw&s',
      level: 'Beginner to Advanced',
      duration: '45 min'
    },
    {
      name: 'Contemporary',
      description: 'Explore emotional expression through fluid, interpretive movement. Combine elements of ballet, jazz, and modern dance to tell stories through graceful, flowing choreography.',
      image: 'https://tse1.mm.bing.net/th/id/OIP.B1ZY7nA6I6avI0vW4WOXNgHaE9?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
      level: 'Intermediate',
      duration: '60 min'
    },
    {
      name: 'Jazz',
      description: 'Energetic and theatrical dance style featuring sharp movements, leaps, and turns. Perfect for building performance skills while having fun with upbeat music and dynamic choreography.',
      image: 'https://tse1.mm.bing.net/th/id/OIP.tQ5WtzkxDtWIQVS6hbEyqQHaE8?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
      level: 'All Levels',
      duration: '50 min'
    },
    {
      name: 'Ballroom',
      description: 'Learn elegant partner dancing including waltz, foxtrot, and tango. Develop coordination, connection, and social dance skills in this sophisticated and romantic dance style.',
      image: 'https://tse4.mm.bing.net/th/id/OIP.JJtlpkDOHrxMaTFXPAISqgHaER?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
      level: 'Beginner to Advanced',
      duration: '60 min'
    },
    {
      name: 'Modern Dance',
      description: 'Innovative movement exploring gravity, floor work, and creative expression. Break traditional dance boundaries while developing your unique artistic voice and physical awareness.',
      image: 'https://tse1.mm.bing.net/th/id/OIP.a6Zjc5NefhfR4q7PjKhdYwHaEK?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
      level: 'Intermediate to Advanced',
      duration: '55 min'
    },
    {
      name: 'Tap Dance',
      description: 'Create music with your feet through rhythmic percussion. Learn classic tap techniques, syncopated rhythms, and develop musicality while mastering this uniquely American art form.',
      image: 'https://tse2.mm.bing.net/th/id/OIP.UQFet-_EfXEC4tHa-FSszwHaE8?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
      level: 'All Levels',
      duration: '45 min'
    },
    {
      name: 'Latin Dance',
      description: 'Passionate and rhythmic partner dancing including salsa, bachata, and merengue. Experience the joy of Latin culture through sensual movements and infectious rhythms.',
      image: 'https://tse2.mm.bing.net/th/id/OIP.1OKzCGtrEZOQsEAFOBKxmAHaE8?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
      level: 'Beginner to Advanced',
      duration: '60 min'
    },
    {
      name: 'Breakdancing',
      description: 'Master the art of breaking with power moves, toprock, and freezes. Build strength, agility, and creativity while learning this dynamic street dance culture and battle techniques.',
      image: 'https://cdn.pixabay.com/photo/2017/08/07/11/02/street-dancer-2602633_1280.jpg',
      level: 'Intermediate to Advanced',
      duration: '50 min'
    },
    {
      name: 'Lyrical Dance',
      description: 'Combine ballet technique with emotional storytelling through music interpretation. Express deep feelings and narratives through flowing, graceful movements that touch the soul.',
      image: 'https://th.bing.com/th/id/OIP.bxdf8CIZuNxH9Gvxwhh1UQHaE7?o=7&cb=ucfimg2&rm=3&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
      level: 'Intermediate',
      duration: '60 min'
    },
    {
      name: 'Bollywood',
      description: 'Vibrant Indian dance combining classical and folk styles with modern choreography. Experience colorful storytelling, expressive hand gestures, and joyful celebration through movement.',
      image: 'https://www.bu.edu/files/2023/06/boston-bollywood_feat-1536x1025.jpg',
      level: 'All Levels',
      duration: '55 min'
    },
    {
      name: 'Swing Dance',
      description: 'Energetic partner dance from the jazz era featuring spins, dips, and playful interactions. Learn Lindy Hop and Charleston while connecting with vintage music and social dancing.',
      image: 'https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?w=400&q=80',
      level: 'Beginner to Intermediate',
      duration: '50 min'
    }
  ]

  useEffect(() => {
    loadClasses()
  }, [])

  const loadClasses = async () => {
    try {
      let apiData = await classAPI.getAll()
      if (!apiData || apiData.length === 0) {
        for (const cls of defaultClasses) {
          await classAPI.create(cls)
        }
        apiData = await classAPI.getAll()
      }
      setAllClasses(apiData || [])
    } catch (error) {
      console.error('Error loading classes:', error)
      setAllClasses([])
    } finally {
      setLoading(false)
    }
  }

  const handleClassClick = (danceClass) => {
    setSelectedClass(danceClass)
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setSelectedClass(null)
  }
 
  if (loading) {
    return (
      <div className="all-classes-page">
        <div className="all-classes-header">
          <h1>All Dance Classes</h1>
          <p>Loading classes...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="all-classes-page">
      <div className="all-classes-header">
        <h1>All Dance Classes</h1>
        <p>Discover our complete range of dance classes for every skill level</p>
      </div>
      
      <div className="all-classes-grid">
        {allClasses.map((danceClass) => (
          <div key={danceClass._id || danceClass.id} className="class-card" onClick={() => handleClassClick(danceClass)} style={{cursor: 'pointer'}}>
            <div className="class-image">
              <img src={danceClass.image} alt={danceClass.name} />
              <div className="class-overlay">
                <span className="class-level">{danceClass.level}</span>
                <span className="class-duration">{danceClass.duration}</span>
              </div>
            </div>
            <div className="class-info">
              <h3>{danceClass.name}</h3>
              <p>{danceClass.description}</p>
              <button className="view-details-btn" style={{background: 'linear-gradient(45deg, #00BCD4, #26C6DA)', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '25px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0, 188, 212, 0.3)', transition: 'all 0.3s ease', fontWeight: 'bold'}}>
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {showModal && selectedClass && (
        <div className="instructor-modal" onClick={closeModal}>
          <div className="instructor-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeModal}>×</button>
            <div className="instructor-details">
              <div className="instructor-photo">
                <img src={selectedClass.image} alt={selectedClass.name} />
              </div>
              <div className="instructor-info">
                <h2>{selectedClass.name}</h2>
                <h3>{selectedClass.level}</h3>
                <p className="experience-detail">{selectedClass.duration} duration</p>
                <p className="bio">{selectedClass.description}</p>
                
                <div className="classes-taught">
                  <h4>Class Information</h4>
                  <div className="class-tags">
                    <span className="class-tag">Level: {selectedClass.level}</span>
                    <span className="class-tag">Duration: {selectedClass.duration}</span>
                  </div>
                </div>
                
                <div style={{marginTop: '20px'}}>
                  <Link 
                    to={`/class-register/${selectedClass._id || selectedClass.id}`}
                    state={{ className: selectedClass.name }}
                    className="view-details-btn"
                    onClick={closeModal}
                    style={{background: 'linear-gradient(45deg, #00BCD4, #26C6DA)', color: 'white', padding: '15px 30px', borderRadius: '30px', textDecoration: 'none', display: 'inline-block', marginRight: '10px', boxShadow: '0 6px 20px rgba(0, 188, 212, 0.4)', transition: 'all 0.3s ease', fontWeight: 'bold'}}
                  >
                    Register Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <div className="back-home-section">
        <Link to="/" className="back-home-btn">← Back to Home</Link>
      </div>
    </div>
  )
}

export default AllClasses