import './PrivacyPolicy.css'

function PrivacyPolicy() {
  return (
    <div className="privacy-policy">
      <div className="privacy-container">
        <h1>Privacy Policy</h1>
        <p className="last-updated">Last Updated: January 2024</p>

        <section>
          <h2>1. Information We Collect</h2>
          <p>We collect information that you provide directly to us, including:</p>
          <ul>
            <li>Name, email address, phone number, and mailing address</li>
            <li>Payment and billing information</li>
            <li>Class enrollment and attendance records</li>
            <li>Emergency contact information</li>
            <li>Medical information relevant to dance instruction</li>
          </ul>
        </section>

        <section>
          <h2>2. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Process class registrations and payments</li>
            <li>Communicate with you about classes, schedules, and events</li>
            <li>Provide customer support and respond to inquiries</li>
            <li>Send promotional materials and newsletters (with your consent)</li>
            <li>Improve our services and develop new programs</li>
            <li>Ensure the safety and security of our students</li>
          </ul>
        </section>

        <section>
          <h2>3. Information Sharing</h2>
          <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:</p>
          <ul>
            <li>With your explicit consent</li>
            <li>To comply with legal obligations</li>
            <li>To protect the rights and safety of our academy and students</li>
            <li>With service providers who assist in our operations (under strict confidentiality agreements)</li>
          </ul>
        </section>

        <section>
          <h2>4. Data Security</h2>
          <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.</p>
        </section>

        <section>
          <h2>5. Children's Privacy</h2>
          <p>We take special care to protect the privacy of children under 13. We collect only necessary information for enrollment and emergency purposes, and we obtain parental consent before collecting any personal information from minors.</p>
        </section>

        <section>
          <h2>6. Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Access and review your personal information</li>
            <li>Request corrections to inaccurate information</li>
            <li>Request deletion of your information (subject to legal requirements)</li>
            <li>Opt-out of marketing communications</li>
            <li>Withdraw consent for data processing</li>
          </ul>
        </section>

        <section>
          <h2>7. Cookies and Tracking</h2>
          <p>Our website may use cookies and similar tracking technologies to enhance user experience. You can control cookie settings through your browser preferences.</p>
        </section>

        <section>
          <h2>8. Changes to This Policy</h2>
          <p>We may update this privacy policy from time to time. We will notify you of any significant changes by posting the new policy on our website and updating the "Last Updated" date.</p>
        </section>

        <section>
          <h2>9. Contact Us</h2>
          <p>If you have any questions or concerns about this privacy policy or our data practices, please contact us:</p>
          <div className="contact-details">
            <p><strong>Dance School Academy</strong></p>
            <p>123 Dance Street, City, State 12345</p>
            <p>Phone: (555) 123-4567</p>
            <p>Email: privacy@danceschoolacademy.com</p>
          </div>
        </section>

        <div className="back-link">
          <a href="/">← Back to Home</a>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy
