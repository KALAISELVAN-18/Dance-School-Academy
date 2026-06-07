import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { classAPI } from '../services/api'
import './Classes.css'

function Classes() {
  const [classes, setClasses] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedClass, setSelectedClass] = useState(null)
  const [showModal, setShowModal] = useState(false)

  const defaultClasses = [
    {
      name: 'Ballet',
      level: 'All Levels',
      description: 'Classical ballet technique and grace',
      image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=400&q=80',
      duration: '60 min'
    },
    {
      name: 'Hip Hop',
      level: 'Beginner to Advanced',
      description: 'Urban dance styles and choreography',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-tTufE2yPGS3vU5CkOBF5hmO3e4dR5XAuzw&s',
      duration: '45 min'
    },
    {
      name: 'Contemporary',
      level: 'Intermediate',
      description: 'Modern expressive movement',
      image: 'https://tse1.mm.bing.net/th/id/OIP.B1ZY7nA6I6avI0vW4WOXNgHaE9?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
      duration: '60 min'
    },
    {
      name: 'Jazz',
      level: 'All Levels',
      description: 'Energetic theatrical dance style',
      image: 'https://tse1.mm.bing.net/th/id/OIP.tQ5WtzkxDtWIQVS6hbEyqQHaE8?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
      duration: '50 min'
    },
    {
      name: 'Ballroom',
      level: 'Beginner to Advanced',
      description: 'Elegant partner dancing',
      image: 'https://tse4.mm.bing.net/th/id/OIP.JJtlpkDOHrxMaTFXPAISqgHaER?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
      duration: '60 min'
    },
    {
      name: 'Modern Dance',
      level: 'Intermediate to Advanced',
      description: 'Innovative movement and creative expression',
      image: 'https://tse1.mm.bing.net/th/id/OIP.a6Zjc5NefhfR4q7PjKhdYwHaEK?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
      duration: '55 min'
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
      setClasses(apiData || [])
    } catch (error) {
      console.error('Error loading classes:', error)
      setClasses([])
    } finally {
      setLoading(false)
    }
  }

  const handleClassClick = (cls) => {
    setSelectedClass(cls)
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setSelectedClass(null)
  }

  if (loading) {
    return (
      <section id="classes" className="classes">
        <div className="container">
          <h2>Our Classes</h2>
          <div className="class-grid">
            <div>Loading classes...</div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="classes" className="classes">
      <div className="container">
        <h2>Our Classes</h2>
        <div className="class-grid">
          {classes.slice(0, 6).map((cls) => (
            <div key={cls._id || cls.id} className="class-card" onClick={() => handleClassClick(cls)} style={{cursor: 'pointer'}}>
              <div className="class-image" style={{ backgroundImage: `url(${cls.image})` }}></div>
              <div className="class-content">
                <h3>{cls.name}</h3>
                <span className="level">{cls.level}</span>
                <p>{cls.description}</p>
                <button className="register-class-btn" style={{background: 'linear-gradient(45deg, #00BCD4, #26C6DA)', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '25px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0, 188, 212, 0.3)', transition: 'all 0.3s ease', fontWeight: 'bold'}}>
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="explore-more-section">
          <Link to="/all-classes" className="explore-more-btn">Explore More Classes</Link>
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
      </div>
    </section>
  )
}

export default Classes