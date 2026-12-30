
import { useState } from 'react'
import './Login.css'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)

      const response = await fetch(
        'http://localhost:5000/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: formData.email.trim().toLowerCase(),
            password: formData.password
          })
        }
      )

      const data = await response.json()

      if (response.ok) {
        alert(data.message || 'Login successful!')
        // Save JWT token
localStorage.setItem('token', data.token)

// Save logged-in student details
localStorage.setItem('student', JSON.stringify(data.student))

        setFormData({
          email: '',
          password: ''
        })

        navigate('/student-dashboard')
      } else {
        alert(data.message || 'Invalid email or password!')
      }

    } catch (error) {
  console.error('Login Error:', error)
  alert('Login Error: ' + error.message)

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-glow glow-one"></div>
      <div className="auth-glow glow-two"></div>

      <div className="auth-card login-card">

        <Link to="/" className="auth-brand">
          <span className="brand-icon">C</span>
          <span>Campus<span>Fix</span></span>
        </Link>

        <div className="auth-heading">
          <span className="auth-tag">STUDENT PORTAL</span>
          <h1>Welcome Back!</h1>
          <p>Login to continue making your campus better.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <label htmlFor="login-email">Email Address</label>
          <input
            id="login-email"
            type="email"
            name="email"
            placeholder="Enter your college email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login to CampusFix'}
            {!loading && <span> →</span>}
          </button>

        </form>

        <p className="auth-footer">
          Don't have an account?
          <Link to="/register"> Create Account</Link>
        </p>

        <div className="auth-divider">
          <span>YOUR CAMPUS. YOUR VOICE.</span>
        </div>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

      </div>
    </div>
  )
}

export default Login
