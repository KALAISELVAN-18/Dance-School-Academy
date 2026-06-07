import { useState } from 'react'
import './FAQ.css'

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "What age groups do you teach?",
      answer: "We offer classes for all age groups, from toddlers (age 3+) to adults. Our classes are divided into age-appropriate groups: Tiny Tots (3-5), Kids (6-12), Teens (13-17), and Adults (18+)."
    },
    {
      question: "Do I need prior dance experience to join?",
      answer: "Not at all! We welcome students of all skill levels, from complete beginners to advanced dancers. Our instructors will assess your level and place you in the appropriate class."
    },
    {
      question: "What should I wear to class?",
      answer: "Wear comfortable, fitted clothing that allows freedom of movement. For ballet, leotards and tights are recommended. For other styles, athletic wear works great. Dance shoes specific to your class style are required (we can advise on purchases)."
    },
    {
      question: "How do I register for classes?",
      answer: "You can register online through our website, call us at (555) 123-4567, or visit our studio in person. We recommend scheduling a trial class first to ensure the class is the right fit for you."
    },
    {
      question: "What is your class schedule?",
      answer: "We offer classes Monday through Saturday, with various time slots from early morning to evening. Check our Schedule section for detailed timings, or contact us for the most current schedule."
    },
    {
      question: "Do you offer trial classes?",
      answer: "Yes! We offer a free trial class for new students. This allows you to experience our teaching style and facility before committing to a full session."
    },
    {
      question: "What are your fees and payment options?",
      answer: "Our fees vary by class type and frequency. We offer monthly packages, semester plans, and drop-in rates. Payment can be made via credit card, debit card, or bank transfer. Contact us for detailed pricing."
    },
    {
      question: "Do you prepare students for competitions?",
      answer: "Yes! We have competitive teams for students interested in participating in regional and national dance competitions. Auditions are held annually, and additional training sessions are provided."
    },
    {
      question: "What is your cancellation policy?",
      answer: "If you need to miss a class, please notify us at least 24 hours in advance. We offer makeup classes for missed sessions when possible. Refunds are available according to our refund policy (contact office for details)."
    },
    {
      question: "Do you host performances or recitals?",
      answer: "Absolutely! We hold an annual recital where all students can showcase what they've learned. We also organize smaller performances throughout the year and participate in community events."
    },
    {
      question: "Are parents allowed to watch classes?",
      answer: "For younger students, we have observation windows where parents can watch. For older students, we encourage independence, but parents are welcome during the first and last class of each session."
    },
    {
      question: "Do you offer private lessons?",
      answer: "Yes, we offer private one-on-one lessons for students who want personalized attention or are preparing for auditions, competitions, or special events. Contact us to schedule."
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="faq-page">
      <div className="faq-hero">
        <h1>Frequently Asked Questions</h1>
        <p>Find answers to common questions about our dance academy</p>
      </div>

      <div className="faq-container">
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className={`faq-item ${openIndex === index ? 'active' : ''}`}>
              <div className="faq-question" onClick={() => toggleFAQ(index)}>
                <h3>{faq.question}</h3>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </div>
              {openIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="faq-contact">
          <h2>Still Have Questions?</h2>
          <p>Can't find the answer you're looking for? Feel free to reach out to us!</p>
          <div className="contact-options">
            <p><span>📍</span><span>387 Dance Street, Chennai, TamilNadu 600601</span></p>
            <p><span>📞</span><span>6369417662</span></p>
            <p><span>✉️</span><span>danceacademy@gmail.com</span></p>
            <p><span>🕒</span><span>Office Hours: Mon-Sat, 9:00 AM - 9:00 PM</span></p>
          </div>
          <a href="/" className="back-home-btn">← Back to Home</a>
        </div>
      </div>
    </div>
  )
}

export default FAQ
