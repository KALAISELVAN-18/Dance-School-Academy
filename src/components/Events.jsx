import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Events.css'

function Events() {
  const [events] = useState([
    {
      id: 1,
      title: "Annual Dance Recital 2025",
      date: "2025-12-30",
      time: "7:00 PM",
      location: "Main Theater Hall",
      description: "Join us for our spectacular annual recital featuring performances from all our dance classes. Students will showcase their skills in ballet, hip hop, contemporary, and more!",
      image: "https://utsav.gov.in/public/event_category_banner/1656592649.png",
      category: "Performance"
    },
    {
      id: 2,
      title: "Hip Hop Battle Championship",
      date: "2025-12-28",
      time: "6:00 PM",
      location: "Studio A",
      description: "Calling all hip hop dancers! Compete in our exciting battle championship with amazing prizes and recognition for the best performers.",
      image: "https://tse3.mm.bing.net/th/id/OIP.CgkfsrDleZHadA5f-Ud9FwHaE8?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      category: "Competition"
    },
    {
      id: 3,
      title: "Ballet Workshop with Guest Artist",
      date: "2026-02-15",
      time: "2:00 PM",
      location: "Studio B",
      description: "Special workshop with renowned ballet artist Maria Rodriguez. Learn advanced techniques and get personalized feedback on your performance.",
      image: "https://cdn.pixabay.com/photo/2016/04/22/10/17/workshop-1345512_1280.jpg",
      category: "Workshop"
    },
    {
      id: 4,
      title: "Dance Academy Open House",
      date: "2026-06-15",
      time: "10:00 AM",
      location: "All Studios",
      description: "Visit our academy, meet our instructors, and try free sample classes. Perfect for new students and their families to explore our programs.",
      image: "https://www.dcdancesportacademy.com/wp-content/uploads/2025/06/DCDA-OpenHouseJune15-1024x536.jpg",
      category: "Open House"
    },
    {
      id: 5,
      title: "Contemporary Dance Intensive",
      date: "2026-02-05",
      time: "1:00 PM",
      location: "Studio C",
      description: "3-hour intensive workshop focusing on contemporary dance techniques, improvisation, and creative expression. All levels welcome.",
      image: "https://www.uncsa.edu/summer/dance-summer-intensives/img/banner/contemporary-banner.png",
      category: "Workshop"
    },
    {
      id: 6,
      title: "Holiday Dance Party",
      date: "2026-04-20",
      time: "5:00 PM",
      location: "Main Hall",
      description: "Celebrate the holidays with music, dancing, and fun! Open to all students, families, and friends. Refreshments will be provided.",
      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&q=80",
      category: "Social"
    }
  ])

  const [selectedEvent, setSelectedEvent] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = (event) => {
    setSelectedEvent(event)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setSelectedEvent(null)
    setIsModalOpen(false)
  }

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  const isUpcoming = (dateString) => {
    return new Date(dateString) >= new Date()
  }

  const upcomingEvents = events.filter(event => isUpcoming(event.date))

  return (
    <div className="events-page">
      <div className="events-hero">
        <h1>Upcoming Events</h1>
        <p>Don't miss out on our exciting dance events and workshops</p>
      </div>

      <div className="events-container">
        <div className="events-grid">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="event-card">
              <div className="event-image">
                <img src={event.image} alt={event.title} />
                <div className="event-category">{event.category}</div>
              </div>
              <div className="event-content">
                <h3>{event.title}</h3>
                <div className="event-details">
                  <div className="event-date">
                    <span>📅</span>
                    <span>{formatDate(event.date)}</span>
                  </div>
                  <div className="event-time">
                    <span>🕒</span>
                    <span>{event.time}</span>
                  </div>
                  <div className="event-location">
                    <span>📍</span>
                    <span>{event.location}</span>
                  </div>
                </div>
                <p className="event-description">{event.description.substring(0, 100)}...</p>
                <button 
                  className="view-details-btn"
                  onClick={() => openModal(event)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {upcomingEvents.length === 0 && (
          <div className="no-events">
            <h3>No Upcoming Events</h3>
            <p>Check back soon for new exciting events and workshops!</p>
          </div>
        )}

        <div className="back-to-home">
          <Link to="/" className="back-home-btn">
            ← Back to Home
          </Link>
        </div>
      </div>

      {/* Event Detail Modal */}
      {isModalOpen && selectedEvent && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="modal-body">
              <div className="modal-image">
                <img src={selectedEvent.image} alt={selectedEvent.title} />
                <div className="modal-category">{selectedEvent.category}</div>
              </div>
              <div className="modal-info">
                <h2>{selectedEvent.title}</h2>
                <div className="modal-details">
                  <div className="detail-item">
                    <span className="detail-icon">📅</span>
                    <div>
                      <strong>Date</strong>
                      <p>{formatDate(selectedEvent.date)}</p>
                    </div>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">🕒</span>
                    <div>
                      <strong>Time</strong>
                      <p>{selectedEvent.time}</p>
                    </div>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">📍</span>
                    <div>
                      <strong>Location</strong>
                      <p>{selectedEvent.location}</p>
                    </div>
                  </div>
                </div>
                <div className="modal-description">
                  <h3>About This Event</h3>
                  <p>{selectedEvent.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Events