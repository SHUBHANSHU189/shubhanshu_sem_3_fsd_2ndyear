
import { useState } from 'react'
import './Register.css'
import { Link } from 'react-router-dom'

function Register() {

  const [formData, setFormData] = useState({
    name: '',
    rollNumber: '',
    email: '',
    password: '',
    confirmPassword: ''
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

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    if (formData.password.length < 8) {
      alert('Password must contain at least 8 characters!')
      return
    }

    try {
      setLoading(true)

      const response = await fetch(
        'http://localhost:5000/api/students/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            rollNumber: formData.rollNumber.trim(),
            email: formData.email.trim().toLowerCase(),
            password: formData.password
          })
        }
      )

      const data = await response.json()

      if (response.ok) {
        alert(data.message || 'Registration successful!')

        setFormData({
          name: '',
          rollNumber: '',
          email: '',
          password: '',
          confirmPassword: ''
        })

      } else {
        alert(data.message || 'Registration failed!')
      }

    } catch (error) {
      console.error('Registration error:', error)
      alert('Cannot connect to server. Please check your backend.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-glow glow-one"></div>
      <div className="auth-glow glow-two"></div>

      <div className="auth-card register-card">

        <Link to="/" className="auth-brand">
          <span className="brand-icon">C</span>
          <span>Campus<span>Fix</span></span>
        </Link>

        <div className="auth-heading">
          <span className="auth-tag">JOIN OUR CAMPUS COMMUNITY</span>
          <h1>Create Account</h1>
          <p>Be a part of making your campus smarter and better.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <label htmlFor="register-name">Full Name</label>
          <input
            id="register-name"
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
            required
          />

          <label htmlFor="register-roll">Roll Number</label>
          <input
            id="register-roll"
            type="text"
            name="rollNumber"
            placeholder="Enter your college roll number"
            value={formData.rollNumber}
            onChange={handleChange}
            required
          />

          <label htmlFor="register-email">College Email</label>
          <input
            id="register-email"
            type="email"
            name="email"
            placeholder="Enter your college email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />

          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            type="password"
            name="password"
            placeholder="Create a password (minimum 8 characters)"
            value={formData.password}
            onChange={handleChange}
            autoComplete="new-password"
            required
            minLength={8}
          />

          <label htmlFor="register-confirm">Confirm Password</label>
          <input
            id="register-confirm"
            type="password"
            name="confirmPassword"
            placeholder="Re-enter your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            autoComplete="new-password"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create My Account'}
            {!loading && <span> →</span>}
          </button>

        </form>

        <p className="auth-footer">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

      </div>
    </div>
  )
}

export default Register
