
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './NewComplaint.css'

function NewComplaint() {
  const navigate = useNavigate()

  const [complaint, setComplaint] = useState({
    title: '',
    category: '',
    location: '',
    description: ''
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setComplaint({
      ...complaint,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const token = localStorage.getItem('token')

      if (!token) {
        throw new Error('Please log in first.')
      }

      const response = await fetch(
        'http://localhost:5000/api/complaints',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(complaint)
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to submit complaint.')
      }

      console.log('Saved complaint:', data.complaint)

      alert('Complaint submitted successfully! 🎉')
      navigate('/student-dashboard')

    } catch (err) {
      console.error('Complaint Error:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="complaint-page">

      <nav className="complaint-nav">
        <h2>CampusFix</h2>
        <Link to="/student-dashboard">Back to Dashboard</Link>
      </nav>

      <div className="complaint-container">

        <h1>Submit a Complaint</h1>
        <p>Tell us about the issue you're facing on campus.</p>

        <form onSubmit={handleSubmit}>

          <label>Complaint Title</label>
          <input
            type="text"
            name="title"
            placeholder="Enter complaint title"
            value={complaint.title}
            onChange={handleChange}
            required
          />

          <label>Complaint Category</label>
          <select
            name="category"
            value={complaint.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Electrical">Electrical</option>
            <option value="Water">Water</option>
            <option value="Wi-Fi">Wi-Fi</option>
            <option value="Classroom">Classroom</option>
            <option value="Cleanliness">Cleanliness</option>
            <option value="Other">Other</option>
          </select>

          <label>Location</label>
          <input
            type="text"
            name="location"
            placeholder="Enter location"
            value={complaint.location}
            onChange={handleChange}
            required
          />

          <label>Complaint Description</label>
          <textarea
            name="description"
            placeholder="Describe your problem..."
            value={complaint.description}
            onChange={handleChange}
            required
          />

          {error && (
            <p className="error-message">{error}</p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Complaint'}
          </button>

        </form>
      </div>
    </div>
  )
}

export default NewComplaint
