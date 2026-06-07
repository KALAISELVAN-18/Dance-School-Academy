import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { classAPI, registrationAPI, classRegistrationAPI, instructorAPI, contactAPI, userAPI } from '../services/api'
import UserManagement from './UserManagement'
import './AdminDashboard.css'

function AdminDashboard() {
  const navigate = useNavigate()
  const [currentUser, setCurrentUser] = useState(null)
  const [activeTab, setActiveTab] = useState('users')
  const [users, setUsers] = useState([])
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [classList, setClassList] = useState([])
  const [showAddClass, setShowAddClass] = useState(false)
  const [newClass, setNewClass] = useState({
    name: '',
    description: '',
    level: '',
    duration: ''
  })
  const [editingClass, setEditingClass] = useState(null)

  const [registrations, setRegistrations] = useState([])
  const [showAddRegistration, setShowAddRegistration] = useState(false)
  const [newRegistration, setNewRegistration] = useState({
    fullName: '',
    email: '',
    phone: '',
    age: '',
    experienceLevel: '',
    preferredSchedule: '',
    className: ''
  })

  const [instructors, setInstructors] = useState([])
  const [showAddInstructor, setShowAddInstructor] = useState(false)
  const [editingInstructor, setEditingInstructor] = useState(null)
  const [newInstructor, setNewInstructor] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    experience: '',
    bio: ''
  })

  const [contacts, setContacts] = useState([])

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}')
    if (!user.role || user.role !== 'admin') {
      navigate('/')
      return
    }
    setCurrentUser(user)
    loadUsers()
    loadClassList()
    loadRegistrations()
    loadInstructors()
    loadContacts()
  }, [navigate])



  const loadUsers = async () => {
    try {
      const allUsers = await userAPI.getAll()
      setUsers(allUsers || [])
    } catch (error) {
      console.error('Error loading users:', error)
      // Fallback to localStorage if API fails
      const localUsers = JSON.parse(localStorage.getItem('users') || '[]')
      setUsers(localUsers)
    }
  }



  const loadClassList = async () => {
    try {
      const allClasses = await classAPI.getAll()
      setClassList(allClasses)
    } catch (error) {
      console.error('Error loading classes:', error)
    }
  }

  const loadRegistrations = async () => {
    try {
      const allRegistrations = await registrationAPI.getAll()
      setRegistrations(allRegistrations || [])
    } catch (error) {
      console.error('Error loading registrations:', error)
      setRegistrations([])
    }
  }

  const loadInstructors = async () => {
    try {
      const allInstructors = await instructorAPI.getAll()
      setInstructors(allInstructors || [])
    } catch (error) {
      console.error('Error loading instructors:', error)
      setInstructors([])
    }
  }

  const loadContacts = async () => {
    try {
      const allContacts = await contactAPI.getAll()
      setContacts(allContacts || [])
    } catch (error) {
      console.error('Error loading contacts:', error)
      setContacts([])
    }
  }

  const handleAddClass = async (e) => {
    e.preventDefault()
    if (!newClass.name || !newClass.description || !newClass.level || !newClass.duration) {
      alert('Please fill all fields!')
      return
    }
    
    try {
      const classToAdd = {
        name: newClass.name,
        description: newClass.description,
        level: newClass.level,
        duration: newClass.duration,
        image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=400&q=80'
      }
      
      await classAPI.create(classToAdd)
      loadClassList()
      setNewClass({ name: '', description: '', level: '', duration: '' })
      setShowAddClass(false)
      alert('Class added successfully!')
    } catch (error) {
      alert('Error adding class!')
      console.error('Error adding class:', error)
    }
  }

  const deleteClass = async (classId) => {
    if (window.confirm('Are you sure you want to delete this class?')) {
      try {
        await classAPI.delete(classId)
        loadClassList()
        alert('Class deleted successfully!')
      } catch (error) {
        alert('Error deleting class!')
        console.error('Error deleting class:', error)
      }
    }
  }

  const deleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        // For now, just remove from local state since we don't have delete API
        const updatedUsers = users.filter(user => user._id !== userId)
        setUsers(updatedUsers)
        // Also update localStorage as backup
        localStorage.setItem('users', JSON.stringify(updatedUsers))
        alert('User deleted successfully!')
      } catch (error) {
        alert('Error deleting user!')
        console.error('Error deleting user:', error)
      }
    }
  }

  const handleAddRegistration = async (e) => {
    e.preventDefault()
    if (!newRegistration.fullName || !newRegistration.email || !newRegistration.phone || !newRegistration.age || !newRegistration.experienceLevel || !newRegistration.preferredSchedule || !newRegistration.className) {
      alert('Please fill all required fields!')
      return
    }
    
    try {
      const registrationData = {
        fullName: newRegistration.fullName,
        email: newRegistration.email,
        phone: newRegistration.phone,
        age: parseInt(newRegistration.age),
        experienceLevel: newRegistration.experienceLevel,
        preferredSchedule: newRegistration.preferredSchedule,
        className: newRegistration.className
      }
      
      await registrationAPI.createAdmin(registrationData)
      loadRegistrations()
      setNewRegistration({ fullName: '', email: '', phone: '', age: '', experienceLevel: '', preferredSchedule: '', className: '' })
      setShowAddRegistration(false)
      alert('Student registered successfully!')
    } catch (error) {
      alert('Error registering student!')
      console.error('Error adding registration:', error)
    }
  }

  const deleteRegistration = async (registrationId) => {
    if (window.confirm('Are you sure you want to remove this registration?')) {
      try {
        await registrationAPI.delete(registrationId)
        loadRegistrations()
        alert('Registration removed successfully!')
      } catch (error) {
        alert('Error removing registration!')
        console.error('Error deleting registration:', error)
      }
    }
  }

  const handleAddInstructor = async (e) => {
    e.preventDefault()
    if (!newInstructor.name || !newInstructor.email || !newInstructor.phone || !newInstructor.specialization) {
      alert('Please fill all required fields!')
      return
    }
    
    try {
      const instructorData = {
        fullName: newInstructor.name,
        email: newInstructor.email,
        phoneNumber: newInstructor.phone,
        specialization: newInstructor.specialization,
        experience: newInstructor.experience,
        bio: newInstructor.bio
      }
      
      if (editingInstructor) {
        await instructorAPI.update(editingInstructor._id, instructorData)
        alert('Instructor updated successfully!')
      } else {
        await instructorAPI.create(instructorData)
        alert('Instructor added successfully!')
      }
      loadInstructors()
      setNewInstructor({ name: '', email: '', phone: '', specialization: '', experience: '', bio: '' })
      setShowAddInstructor(false)
      setEditingInstructor(null)
    } catch (error) {
      alert('Error saving instructor!')
      console.error('Error saving instructor:', error)
    }
  }

  const editInstructor = (instructor) => {
    setNewInstructor({
      name: instructor.fullName,
      email: instructor.email,
      phone: instructor.phoneNumber,
      specialization: instructor.specialization,
      experience: instructor.experience || '',
      bio: instructor.bio || ''
    })
    setEditingInstructor(instructor)
    setShowAddInstructor(true)
  }

  const deleteInstructor = async (instructorId) => {
    if (window.confirm('Are you sure you want to delete this instructor?')) {
      try {
        await instructorAPI.delete(instructorId)
        loadInstructors()
        alert('Instructor deleted successfully!')
      } catch (error) {
        alert('Error deleting instructor!')
        console.error('Error deleting instructor:', error)
      }
    }
  }



  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    navigate('/')
  }

  if (!currentUser) return null

  return (
    <div className="admin-dashboard">
      <nav className="admin-navbar">
        <div className="admin-nav-brand">
          <h2>Dance Academy Admin</h2>
        </div>
        <div className="admin-nav-user">
          <button 
            className="mobile-menu-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>
          <span>Hi, {currentUser.fullName}</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="admin-content">
        {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>}
        <div className={`admin-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
          <button 
            className={activeTab === 'users' ? 'active' : ''}
            onClick={() => {
              setActiveTab('users')
              setSidebarOpen(false)
            }}
          >
            User Management
          </button>

          <button 
            className={activeTab === 'classList' ? 'active' : ''}
            onClick={() => {
              setActiveTab('classList')
              setSidebarOpen(false)
            }}
          >
            Class List
          </button>

          <button 
            className={activeTab === 'registrations' ? 'active' : ''}
            onClick={() => {
              setActiveTab('registrations')
              setSidebarOpen(false)
            }}
          >
            Class Registrations
          </button>

          <button 
            className={activeTab === 'instructors' ? 'active' : ''}
            onClick={() => {
              setActiveTab('instructors')
              setSidebarOpen(false)
            }}
          >
            Instructors Management
          </button>

          <button 
            className={activeTab === 'contacts' ? 'active' : ''}
            onClick={() => {
              setActiveTab('contacts')
              setSidebarOpen(false)
            }}
          >
            Contact Messages
          </button>
        </div>

        <div className={`admin-main ${sidebarOpen ? 'sidebar-open' : ''}`}>
          <div className="stats-cards">
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-info">
                <h3>{users.length}</h3>
                <p>Total Users</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🎭</div>
              <div className="stat-info">
                <h3>{classList.length}</h3>
                <p>Dance Classes</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📝</div>
              <div className="stat-info">
                <h3>{registrations.length}</h3>
                <p>Registrations</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">👨‍🏫</div>
              <div className="stat-info">
                <h3>{instructors.length}</h3>
                <p>Instructors</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💬</div>
              <div className="stat-info">
                <h3>{contacts.length}</h3>
                <p>Messages</p>
              </div>
            </div>
          </div>

          {activeTab === 'users' && (
            <UserManagement />
          )}



          {activeTab === 'classList' && (
            <div className="class-list-section">
              <div className="section-header">
                <h3>Class List Management</h3>
                <button 
                  onClick={() => setShowAddClass(true)}
                  className="add-class-btn"
                >
                  Add New Class
                </button>
              </div>
              
              {showAddClass && (
                <div className="add-class-form">
                  <h4>Add New Class</h4>
                  <form onSubmit={handleAddClass}>
                    <input
                      type="text"
                      placeholder="Class Name"
                      value={newClass.name}
                      onChange={(e) => setNewClass({...newClass, name: e.target.value})}
                      required
                    />
                    <textarea
                      placeholder="Class Description"
                      value={newClass.description}
                      onChange={(e) => setNewClass({...newClass, description: e.target.value})}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Level (e.g., All Levels, Beginner)"
                      value={newClass.level}
                      onChange={(e) => setNewClass({...newClass, level: e.target.value})}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Duration (e.g., 60 min)"
                      value={newClass.duration}
                      onChange={(e) => setNewClass({...newClass, duration: e.target.value})}
                      required
                    />
                    <div className="form-buttons">
                      <button type="submit" className="save-btn">Add Class</button>
                      <button 
                        type="button" 
                        onClick={() => setShowAddClass(false)}
                        className="cancel-btn"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}
              
              <div className="classes-table">
                <table>
                  <thead>
                    <tr>
                      <th>Class Name</th>
                      <th>Description</th>
                      <th>Level</th>
                      <th>Duration</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {classList.map((cls) => (
                      <tr key={cls._id}>
                        <td>{cls.name}</td>
                        <td>{cls.description}</td>
                        <td>{cls.level}</td>
                        <td>{cls.duration}</td>
                        <td>
                          <button 
                            onClick={() => deleteClass(cls._id)}
                            className="delete-btn"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'registrations' && (
            <div className="registrations-section">
              <div className="section-header">
                <h3>Class Registration Management</h3>
                <button 
                  onClick={() => setShowAddRegistration(true)}
                  className="add-class-btn"
                >
                  Add Student to Class
                </button>
              </div>
              
              {showAddRegistration && (
                <div className="add-class-form">
                  <h4>Register Student to Class</h4>
                  <form onSubmit={handleAddRegistration}>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={newRegistration.fullName}
                      onChange={(e) => setNewRegistration({...newRegistration, fullName: e.target.value})}
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={newRegistration.email}
                      onChange={(e) => setNewRegistration({...newRegistration, email: e.target.value})}
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={newRegistration.phone}
                      onChange={(e) => setNewRegistration({...newRegistration, phone: e.target.value})}
                      required
                    />
                    <input
                      type="number"
                      placeholder="Age"
                      value={newRegistration.age}
                      onChange={(e) => setNewRegistration({...newRegistration, age: e.target.value})}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Experience Level (e.g., Beginner, Intermediate, Advanced)"
                      value={newRegistration.experienceLevel}
                      onChange={(e) => setNewRegistration({...newRegistration, experienceLevel: e.target.value})}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Preferred Schedule (e.g., Morning, Evening, Weekends)"
                      value={newRegistration.preferredSchedule}
                      onChange={(e) => setNewRegistration({...newRegistration, preferredSchedule: e.target.value})}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Class Name"
                      value={newRegistration.className}
                      onChange={(e) => setNewRegistration({...newRegistration, className: e.target.value})}
                      required
                    />

                    <div className="form-buttons">
                      <button type="submit" className="save-btn">Register Student</button>
                      <button 
                        type="button" 
                        onClick={() => setShowAddRegistration(false)}
                        className="cancel-btn"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}
              
              <div className="registrations-table">
                <table>
                  <thead>
                    <tr>
                      <th>Full Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Age</th>
                      <th>Experience</th>
                      <th>Schedule</th>
                      <th>Class</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registrations && registrations.length > 0 ? (
                      registrations.map((registration) => {
                        return (
                          <tr key={registration._id || Math.random()}>
                            <td>{registration.fullName || 'N/A'}</td>
                            <td>{registration.userEmail || registration.email || 'N/A'}</td>
                            <td>{registration.phone || 'N/A'}</td>
                            <td>{registration.age || 'N/A'}</td>
                            <td>{registration.experienceLevel || 'N/A'}</td>
                            <td>{registration.preferredSchedule || 'N/A'}</td>
                            <td>{registration.className || 'N/A'}</td>
                            <td>{registration.createdAt ? new Date(registration.createdAt).toLocaleDateString() : new Date().toLocaleDateString()}</td>
                            <td>
                              <button 
                                onClick={() => deleteRegistration(registration._id)}
                                className="delete-btn"
                              >
                                Remove
                              </button>
                            </td>
                          </tr>
                        )
                      })
                    ) : (
                      <tr>
                        <td colSpan="9" style={{textAlign: 'center', padding: '20px'}}>No registrations found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'instructors' && (
            <div className="instructors-section">
              <div className="section-header">
                <h3>Instructors Management</h3>
                <button 
                  onClick={() => {
                    setShowAddInstructor(true)
                    setEditingInstructor(null)
                    setNewInstructor({ name: '', email: '', phone: '', specialization: '', experience: '', bio: '' })
                  }}
                  className="add-class-btn"
                >
                  Add New Instructor
                </button>
              </div>
              
              {showAddInstructor && (
                <div className="add-class-form">
                  <h4>{editingInstructor ? 'Edit Instructor' : 'Add New Instructor'}</h4>
                  <form onSubmit={handleAddInstructor}>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={newInstructor.name}
                      onChange={(e) => setNewInstructor({...newInstructor, name: e.target.value})}
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={newInstructor.email}
                      onChange={(e) => setNewInstructor({...newInstructor, email: e.target.value})}
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={newInstructor.phone}
                      onChange={(e) => setNewInstructor({...newInstructor, phone: e.target.value})}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Specialization (e.g., Ballet, Hip Hop, Contemporary)"
                      value={newInstructor.specialization}
                      onChange={(e) => setNewInstructor({...newInstructor, specialization: e.target.value})}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Years of Experience"
                      value={newInstructor.experience}
                      onChange={(e) => setNewInstructor({...newInstructor, experience: e.target.value})}
                    />
                    <textarea
                      placeholder="Bio/Description"
                      value={newInstructor.bio}
                      onChange={(e) => setNewInstructor({...newInstructor, bio: e.target.value})}
                    />
                    <div className="form-buttons">
                      <button type="submit" className="save-btn">
                        {editingInstructor ? 'Update Instructor' : 'Add Instructor'}
                      </button>
                      <button 
                        type="button" 
                        onClick={() => {
                          setShowAddInstructor(false)
                          setEditingInstructor(null)
                        }}
                        className="cancel-btn"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}
              
              <div className="instructors-table">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Specialization</th>
                      <th>Experience</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {instructors && instructors.length > 0 ? (
                      instructors.map((instructor) => (
                        <tr key={instructor._id || Math.random()}>
                          <td>{instructor.fullName || 'N/A'}</td>
                          <td>{instructor.email || 'N/A'}</td>
                          <td>{instructor.phoneNumber || 'N/A'}</td>
                          <td>{instructor.specialization || 'N/A'}</td>
                          <td>{instructor.experience || 'N/A'}</td>
                          <td>
                            <button 
                              onClick={() => editInstructor(instructor)}
                              className="save-btn"
                              style={{marginRight: '5px', padding: '5px 10px'}}
                            >
                              Edit
                            </button>
                            <button 
                              onClick={() => deleteInstructor(instructor._id)}
                              className="delete-btn"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" style={{textAlign: 'center', padding: '20px'}}>No instructors found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'contacts' && (
            <div className="contacts-section">
              <h3>Contact Messages</h3>
              <div className="contacts-table">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Message</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts && contacts.length > 0 ? (
                      contacts.map((contact) => (
                        <tr key={contact._id || Math.random()}>
                          <td>{contact.name || 'N/A'}</td>
                          <td>{contact.email || 'N/A'}</td>
                          <td style={{maxWidth: '300px', wordWrap: 'break-word'}}>{contact.message || 'N/A'}</td>
                          <td>{contact.createdAt ? new Date(contact.createdAt).toLocaleDateString() : 'N/A'}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" style={{textAlign: 'center', padding: '20px'}}>No messages found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard