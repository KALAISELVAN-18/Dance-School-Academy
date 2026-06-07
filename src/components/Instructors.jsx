import { useState } from 'react'
import './Instructors.css'

function Instructors() {
  const [selectedInstructor, setSelectedInstructor] = useState(null)

  const instructors = [
    { 
      id: 1,
      name: 'Sarah Johnson', 
      specialty: 'Ballet & Jazz', 
      experience: '12 years', 
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80',
      bio: 'Sarah is a classically trained ballet dancer with over 12 years of professional experience. She has performed with renowned ballet companies and brings grace and precision to every class.',
      achievements: ['Royal Academy of Dance Certified', 'Former Principal Dancer at City Ballet', 'Choreographer for 15+ productions'],
      classes: ['Ballet Fundamentals', 'Jazz Technique', 'Pointe Work']
    },
    { 
      id: 2,
      name: 'Mike Chen', 
      specialty: 'Hip Hop', 
      experience: '8 years', 
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=80',
      bio: 'Mike brings authentic street dance culture to the studio. His high-energy classes focus on building confidence, rhythm, and individual style through urban dance forms.',
      achievements: ['Battle Champion 2019-2021', 'Choreographer for Music Videos', 'Street Dance Alliance Certified'],
      classes: ['Hip Hop Basics', 'Breaking', 'Urban Choreography']
    },
    { 
      id: 3,
      name: 'Emma Davis', 
      specialty: 'Contemporary & Tap', 
      experience: '10 years', 
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80',
      bio: 'Emma specializes in emotional storytelling through movement. Her contemporary classes explore creative expression while her tap classes focus on rhythm and musicality.',
      achievements: ['Modern Dance Conservatory Graduate', 'Tap Dance Federation Certified', 'Award-winning Choreographer'],
      classes: ['Contemporary Flow', 'Tap Fundamentals', 'Creative Movement']
    },
    { 
      id: 4,
      name: 'Carlos Rodriguez', 
      specialty: 'Salsa & Latin', 
      experience: '15 years', 
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&q=80',
      bio: 'Carlos brings the passion and energy of Latin dance to every class. With 15 years of experience, he teaches authentic techniques from salsa to bachata with cultural respect.',
      achievements: ['World Salsa Champion 2018', 'Latin Dance Congress Instructor', 'Cultural Dance Ambassador'],
      classes: ['Salsa Basics', 'Bachata Romance', 'Latin Fusion']
    }
  ]

  return (
    <section id="instructors" className="instructors">
      <div className="container">
        <h2>Our Instructors</h2>
        <div className="instructor-grid">
          {instructors.map((instructor) => (
            <div key={instructor.id} className="instructor-card" onClick={() => setSelectedInstructor(instructor)}>
              <div className="instructor-avatar" style={{ backgroundImage: `url(${instructor.image})` }}></div>
              <h3>{instructor.name}</h3>
              <p className="specialty">{instructor.specialty}</p>
              <p className="experience">{instructor.experience} experience</p>
              <button className="view-details-btn">View Details</button>
            </div>
          ))}
        </div>

        {selectedInstructor && (
          <div className="instructor-modal" onClick={() => setSelectedInstructor(null)}>
            <div className="instructor-modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setSelectedInstructor(null)}>×</button>
              <div className="instructor-details">
                <div className="instructor-photo">
                  <img src={selectedInstructor.image} alt={selectedInstructor.name} />
                </div>
                <div className="instructor-info">
                  <h2>{selectedInstructor.name}</h2>
                  <h3>{selectedInstructor.specialty}</h3>
                  <p className="experience-detail">{selectedInstructor.experience} of experience</p>
                  <p className="bio">{selectedInstructor.bio}</p>
                  
                  <div className="achievements">
                    <h4>Achievements</h4>
                    <ul>
                      {selectedInstructor.achievements.map((achievement, index) => (
                        <li key={index}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="classes-taught">
                    <h4>Classes Taught</h4>
                    <div className="class-tags">
                      {selectedInstructor.classes.map((className, index) => (
                        <span key={index} className="class-tag">{className}</span>
                      ))}
                    </div>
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

export default Instructors
