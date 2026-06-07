import './Schedule.css'

function Schedule() {
  const schedule = [
    { day: 'Monday', time: '5:00 PM - 6:00 PM', class: 'Ballet', instructor: 'Sarah Johnson' },
    { day: 'Monday', time: '6:30 PM - 7:30 PM', class: 'Hip Hop', instructor: 'Mike Chen' },
    { day: 'Wednesday', time: '5:00 PM - 6:00 PM', class: 'Contemporary', instructor: 'Emma Davis' },
    { day: 'Wednesday', time: '6:30 PM - 7:30 PM', class: 'Jazz', instructor: 'Sarah Johnson' },
    { day: 'Friday', time: '5:00 PM - 6:00 PM', class: 'Salsa', instructor: 'Carlos Rodriguez' },
    { day: 'Saturday', time: '10:00 AM - 11:00 AM', class: 'Tap', instructor: 'Emma Davis' }
  ]

  return (
    <section id="schedule" className="schedule">
      <div className="container">
        <h2>Class Schedule</h2>
        <div className="schedule-table">
          {schedule.map((item, index) => (
            <div key={index} className="schedule-item">
              <div className="day">{item.day}</div>
              <div className="time">{item.time}</div>
              <div className="class-name">{item.class}</div>
              <div className="instructor">{item.instructor}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Schedule
