
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './StudentDashboard.css'

function StudentDashboard() {
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchComplaints = async () => {
    try {
      const token = localStorage.getItem('token')

      if (!token) {
        setError('Please log in to view your complaints.')
        setLoading(false)
        return
      }

      const response = await fetch(
        'http://localhost:5000/api/complaints/my',
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to fetch complaints.')
      }

      setComplaints(data.complaints || [])

    } catch (err) {
      console.error('Fetch Complaints Error:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchComplaints()
  }, [])

  return (
    <div className="dashboard">

      <nav className="dashboard-nav">
        <h2>CampusFix</h2>

        <div>
          <span>Student Portal</span>
          <Link to="/">Home</Link>
        </div>
      </nav>

      <div className="dashboard-content">

        <h1>Welcome to CampusFix! 👋</h1>
        <p>Manage your campus complaints in one place.</p>

        <div className="dashboard-cards">

          <div className="dashboard-card">
            <h3>📝 Submit Complaint</h3>
            <p>Report any issue on your campus.</p>
            <Link to="/new-complaint">
              <button>New Complaint</button>
            </Link>
          </div>

          <div className="dashboard-card">
            <h3>📋 My Complaints</h3>
            <p>View all your submitted complaints.</p>
            <button
              onClick={() => document.getElementById('my-complaints')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Complaints
            </button>
          </div>

          <div className="dashboard-card">
            <h3>📊 Track Status</h3>
            <p>Check the progress of your complaints.</p>
            <button
              onClick={() => document.getElementById('my-complaints')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Track Now
            </button>
          </div>

        </div>

        <section className="complaints-section" id="my-complaints">

          <h2>My Complaints 📋</h2>
          <p>Track all the issues you have reported.</p>

          {loading && (
            <p>Loading your complaints...</p>
          )}

          {error && (
            <p className="error-message">{error}</p>
          )}

          {!loading && !error && complaints.length === 0 && (
            <div className="empty-message">
              <h3>No Complaints Yet!</h3>
              <p>You haven't submitted any complaints.</p>
              <Link to="/new-complaint">
                Submit Your First Complaint
              </Link>
            </div>
          )}

          {!loading && !error && complaints.length > 0 && (
            <div className="complaints-list">

              {complaints.map((item) => (
                <div className="complaint-item" key={item._id}>

                  <div className="complaint-heading">
                    <h3>{item.title}</h3>

                    <span className={`complaint-status status-${item.status?.toLowerCase().replace(/\s+/g, '-')}`}>
                      {item.status}
                    </span>
                  </div>

                  <p><strong>Category:</strong> {item.category}</p>

                  <p><strong>Description:</strong> {item.description}</p>

                  <p><strong>Location:</strong> {item.location}</p>

                  <p>
                    <strong>Submitted:</strong>{' '}
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleDateString('en-IN')
                      : 'Date unavailable'}
                  </p>

                </div>
              ))}

            </div>
          )}

        </section>

      </div>
    </div>
  )
}

export default StudentDashboard
