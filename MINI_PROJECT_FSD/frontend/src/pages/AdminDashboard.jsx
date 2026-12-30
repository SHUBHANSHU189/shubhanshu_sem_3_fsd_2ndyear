
import { useEffect, useState } from 'react'
import './AdminDashboard.css'

function AdminDashboard() {
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchComplaints = async () => {
    try {
      setLoading(true)
      setError('')

      const token = localStorage.getItem('adminToken')

      if (!token) {
        setError('Admin login required. Please login first.')
        setLoading(false)
        return
      }

      const response = await fetch(
        'http://localhost:5000/api/admin/complaints',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to fetch complaints')
      }

      setComplaints(data.complaints || [])

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchComplaints()
  }, [])

  const updateStatus = async (complaintId, newStatus) => {
    try {
      const token = localStorage.getItem('adminToken')

      const response = await fetch(
        `http://localhost:5000/api/admin/complaints/${complaintId}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status: newStatus })
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Status update failed')
      }

      setComplaints(prev =>
        prev.map(item =>
          item._id === complaintId
            ? { ...item, status: newStatus }
            : item
        )
      )

      alert('Complaint status updated successfully!')

    } catch (err) {
      alert(err.message)
    }
  }

  const pending = complaints.filter(
    item => item.status === 'Pending'
  ).length

  const inProgress = complaints.filter(
    item => item.status === 'In Progress'
  ).length

  const resolved = complaints.filter(
    item => item.status === 'Resolved'
  ).length

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    localStorage.removeItem('admin')
    window.location.href = '/admin-login'
  }

  return (
    <div className="admin-dashboard">

      <nav className="admin-navbar">
        <h2>CampusFix <span>Admin</span></h2>

        <div className="admin-nav-right">
          <span>Administrator Panel</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <main className="admin-content">

        <div className="admin-heading">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage and monitor all campus complaints.</p>
          </div>

          <button onClick={fetchComplaints}>
            Refresh
          </button>
        </div>

        <div className="admin-stats">

          <div className="admin-stat-card">
            <h3>Total Complaints</h3>
            <h1>{complaints.length}</h1>
          </div>

          <div className="admin-stat-card pending-card">
            <h3>Pending</h3>
            <h1>{pending}</h1>
          </div>

          <div className="admin-stat-card progress-card">
            <h3>In Progress</h3>
            <h1>{inProgress}</h1>
          </div>

          <div className="admin-stat-card resolved-card">
            <h3>Resolved</h3>
            <h1>{resolved}</h1>
          </div>

        </div>

        <section className="admin-complaints">

          <h2>All Student Complaints</h2>

          {loading && <p>Loading complaints...</p>}

          {error && (
            <p className="admin-error">{error}</p>
          )}

          {!loading && !error && complaints.length === 0 && (
            <p>No complaints submitted yet.</p>
          )}

          {!loading && !error && complaints.length > 0 && (

            <div className="admin-table-wrapper">

              <table className="admin-table">

                <thead>
                  <tr>
                    <th>Complaint</th>
                    <th>Student Details</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {complaints.map(item => (

                    <tr key={item._id}>

                      <td>
                        <strong>{item.title}</strong>
                        <p>{item.description}</p>
                      </td>

                      <td>
                        <strong>
                          {item.student?.name || 'Unknown'}
                        </strong>
                        <p>{item.student?.email || 'N/A'}</p>
                        <p>
                          Roll No: {item.student?.rollNumber || 'N/A'}
                        </p>
                      </td>

                      <td>{item.category}</td>

                      <td>{item.location}</td>

                      <td>
                        {new Date(item.createdAt).toLocaleDateString()}
                      </td>

                      <td>
                        <select
                          className={`admin-status status-${item.status?.toLowerCase().replace(/\s+/g, '-')}`}
                          value={item.status}
                          onChange={(e) =>
                            updateStatus(item._id, e.target.value)
                          }
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </td>

                    </tr>

                  ))}
                </tbody>

              </table>

            </div>
          )}

        </section>

      </main>
    </div>
  )
}

export default AdminDashboard
