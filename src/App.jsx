
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Classes from './components/Classes'
import Schedule from './components/Schedule'
import Instructors from './components/Instructors'
import Contact from './components/Contact'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import PrivacyPolicy from './components/PrivacyPolicy'
import AboutPage from './components/AboutPage'
import FAQ from './components/FAQ'
import Login from './components/Login'
import Register from './components/Register'
import ForgotPassword from './components/ForgotPassword'
import ClassRegister from './components/ClassRegister'
import AllClasses from './components/AllClasses'
import AdminDashboard from './components/AdminDashboard'
import Events from './components/Events'
import PartyLights from './components/PartyLights'

function App() {
  
  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <PartyLights />
        <Routes>
          <Route path="/" element={
            <>
              <Navbar />
              <Hero />
              <About />
              <Classes />
              <Schedule />
              <Instructors />
              <Testimonials />
              <Contact />
            </>
          } />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/class-register/:classId" element={<ClassRegister />} />
          <Route path="/all-classes" element={<AllClasses />} />
          <Route path="/events" element={<Events />} />
          <Route path="/register/:classId" element={<ClassRegister />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
