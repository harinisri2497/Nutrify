import { useEffect, useState } from 'react'
import '../App.css'

function Profile() {

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    const token = localStorage.getItem('token')

    fetch('http://localhost:3000/profile', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => {
        setUser(data)
      })
      .catch(err => console.log(err))
      .finally(() => setLoading(false))

  }, [])

  if (loading) {
    return <div className="main-content">Loading profile...</div>
  }

  if (!user) {
    return <div className="main-content">Unable to load profile.</div>
  }

  return (

    <div className="main-content">

      <div className="topbar">
        <div>
          <h2>My Profile 👤</h2>
          <p>View your personal information.</p>
        </div>
      </div>

      <div className="profile-container">

        <div className="profile-header">
          <div className="profile-avatar">👤</div>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>

        <div className="profile-details">

          <div className="profile-item">
            <span>Full Name</span>
            <h3>{user.name}</h3>
          </div>

          <div className="profile-item">
            <span>Email Address</span>
            <h3>{user.email}</h3>
          </div>

          <div className="profile-item">
            <span>Age</span>
            <h3>{user.Age} years</h3>
          </div>

          <div className="profile-item">
            <span>Height</span>
            <h3>{user.height} cm</h3>
          </div>

          <div className="profile-item">
            <span>Weight</span>
            <h3>{user.weight} kg</h3>
          </div>

          <div className="profile-item">
            <span>Role</span>
            <h3>{user.role}</h3>
          </div>

        </div>

      </div>

    </div>

  )
}

export default Profile