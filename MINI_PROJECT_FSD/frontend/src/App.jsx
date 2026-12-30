
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import StudentDashboard from './pages/StudentDashboard'
import NewComplaint from './pages/NewComplaint'

function Home() {
  const features = [
    {
      icon: '📝',
      color: 'blue',
      number: '01',
      title: 'Easy Complaint Registration',
      description: 'Submit campus complaints with detailed descriptions and photographs through a simple interface.'
    },
    {
      icon: '📊',
      color: 'purple',
      number: '02',
      title: 'Complaint Status Tracking',
      description: 'Monitor submitted complaints and stay updated about their progress.'
    },
    {
      icon: '🛡️',
      color: 'orange',
      number: '03',
      title: 'Secure Student Accounts',
      description: 'Register and log in using student details with protected password storage.'
    },
    {
      icon: '📸',
      color: 'green',
      number: '04',
      title: 'Photo-Based Reporting',
      description: 'Attach photographs to explain campus problems more clearly.'
    },
    {
      icon: '⚙️',
      color: 'pink',
      number: '05',
      title: 'Centralized Management',
      description: 'Bring student complaints and administrative management together.'
    },
    {
      icon: '🤝',
      color: 'cyan',
      number: '06',
      title: 'Better Communication',
      description: 'Encourage students and administrators to work together.'
    }
  ]

  const steps = [
    {
      icon: '👨‍🎓',
      number: '01',
      title: 'Create Your Account',
      description: 'Register with your student details to access CampusFix.'
    },
    {
      icon: '📋',
      number: '02',
      title: 'Report an Issue',
      description: 'Describe the problem, select a category and attach a photo if supported.'
    },
    {
      icon: '✅',
      number: '03',
      title: 'Track Your Complaint',
      description: 'Check the status and follow the progress of your complaint.'
    }
  ]

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <Link to="/" className="logo">
          <span className="logo-icon">C</span>
          Campus<span>Fix</span>
        </Link>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <Link to="/login" className="login-btn">Login</Link>
          <Link to="/register" className="register-btn">
            Get Started <span>→</span>
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero-section" id="home">

        <div className="hero-glow glow-one"></div>
        <div className="hero-glow glow-two"></div>

        <div className="hero-content">

          <div className="hero-badge">
            <span className="live-dot"></span>
            SMART CAMPUS MANAGEMENT SYSTEM
          </div>

          <h1>
            A Better Campus
            <br />
            Starts With <span>You.</span>
          </h1>

          <p>
            Your campus, your voice, your solution.
            Report problems, upload photos and track
            complaints through one simple platform.
            Together, let's make campus life better.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Get Started Now <span>→</span>
            </Link>

            <a href="#how-it-works" className="secondary-btn">
              Explore Platform <span>↗</span>
            </a>
          </div>

          <div className="trust-line">
            <span>✓</span> Simple Reporting
            <span>✓</span> Transparent Tracking
            <span>✓</span> Student Focused
          </div>

        </div>

        {/* DASHBOARD PREVIEW */}
        <div className="hero-visual">

          <div className="dashboard-card">

            <div className="dashboard-top">
              <div>
                <span className="dashboard-label">
                  CAMPUSFIX OVERVIEW
                </span>
                <h2>Complaint Dashboard</h2>
              </div>
              <span className="dashboard-menu">•••</span>
            </div>

            <div className="welcome-box">
              <div>
                <span>WELCOME TO CAMPUSFIX</span>
                <h3>Your Campus Matters!</h3>
                <p>Make your voice count.</p>
              </div>
              <div className="welcome-icon">🏫</div>
            </div>

            <div className="dashboard-stats">
              <div className="stat-box">
                <span>📝</span>
                <h3>Report</h3>
                <p>New Issue</p>
              </div>

              <div className="stat-box">
                <span>📊</span>
                <h3>Track</h3>
                <p>Complaint Status</p>
              </div>

              <div className="stat-box">
                <span>⚡</span>
                <h3>Resolve</h3>
                <p>Better Campus</p>
              </div>
            </div>

            <div className="recent-heading">
              <h3>Common Campus Issues</h3>
              <span>ISSUE CATEGORIES</span>
            </div>

            <div className="issue-row">
              <span className="issue-icon">💡</span>
              <div>
                <h4>Electrical Problems</h4>
                <p>Lighting and electricity</p>
              </div>
              <span className="issue-arrow">→</span>
            </div>

            <div className="issue-row">
              <span className="issue-icon">🚰</span>
              <div>
                <h4>Water Facilities</h4>
                <p>Water supply and maintenance</p>
              </div>
              <span className="issue-arrow">→</span>
            </div>

            <div className="issue-row">
              <span className="issue-icon">🧹</span>
              <div>
                <h4>Cleanliness</h4>
                <p>Campus hygiene and sanitation</p>
              </div>
              <span className="issue-arrow">→</span>
            </div>

          </div>

          <div className="floating-card">
            <span>✨</span>
            <div>
              <strong>Your Voice Matters</strong>
              <p>Let's improve campus life.</p>
            </div>
          </div>

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

        </div>

        <div className="hero-bottom-label">
          INNOVATION · COMMUNITY · IMPROVEMENT
        </div>

      </section>

      {/* FEATURES */}
      <section className="features-section" id="features">

        <div className="section-heading">
          <span className="section-tag">✦ OUR FEATURES</span>
          <h2>Everything Your Campus Needs</h2>
          <p>
            One platform to report, manage and track
            everyday campus problems.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <div className="feature-card" key={feature.number}>
              <span className="feature-number">{feature.number}</span>
              <div className={`feature-icon ${feature.color}`}>
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="feature-arrow">Explore feature ↗</span>
            </div>
          ))}
        </div>

      </section>

      {/* HOW IT WORKS */}
      <section className="process-section" id="how-it-works">

        <div className="section-heading">
          <span className="section-tag">✦ SIMPLE PROCESS</span>
          <h2>How CampusFix Works</h2>
          <p>Three simple steps towards a better campus.</p>
        </div>

        <div className="process-grid">
          {steps.map((step) => (
            <div className="process-card" key={step.number}>
              <div className="process-icon">{step.icon}</div>
              <span className="step-number">STEP {step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>

      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">

        <div className="about-content">
          <span className="section-tag">✦ WHY CAMPUSFIX?</span>
          <h2>
            Small Changes.
            <span> Better Campus.</span>
            Brighter Future.
          </h2>

          <p>
            CampusFix is designed to simplify campus
            complaint management by connecting students
            and administrators through a centralized
            digital platform.
          </p>

          <Link to="/register" className="about-btn">
            Join CampusFix <span>→</span>
          </Link>
        </div>

        <div className="about-visual">
          <div className="about-orb"></div>
          <div className="about-emoji">🏫</div>
          <span className="about-small-tag">BUILT FOR STUDENTS</span>
          <h3>Every Problem Deserves Attention.</h3>
          <p>Your feedback can make a difference.</p>
          <div className="about-decoration">✦</div>
        </div>

      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-glow"></div>

        <span>YOUR CAMPUS. YOUR RESPONSIBILITY.</span>
        <h2>Ready to Make a Difference?</h2>
        <p>
          Join CampusFix and help create a cleaner,
          smarter and better-managed campus.
        </p>

        <Link to="/register" className="cta-btn">
          Get Started for Free <span>→</span>
        </Link>
      </section>

      {/* FOOTER */}
      <footer id="contact">

        <div className="footer-content">
          <Link to="/" className="logo footer-logo">
            <span className="logo-icon">C</span>
            CampusFix
          </Link>

          <p>
            Making campus management smarter,
            simpler and more transparent.
          </p>
        </div>

        <div className="footer-bottom">
          <span>© 2026 CampusFix. All rights reserved.</span>
          <span>Built for a Better Campus 💙</span>
        </div>

      </footer>

    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/new-complaint" element={<NewComplaint />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
