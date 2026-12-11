import { useEffect, useState } from 'react'
import '../App.css'

function Tracking() {

  const [tracks, setTracks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    const token = localStorage.getItem('token')

    if (!token) {
      alert("Please login first")
      setLoading(false)
      return
    }

    // Getting user ID from JWT token
    const payload = JSON.parse(
      atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))
    )

    const userId = payload._id

    // Getting today's date
    const today = new Date().toLocaleDateString()

    fetch(`http://localhost:3000/mytrack/${userId}/${encodeURIComponent(today)}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => {
        console.log(data)

        if (Array.isArray(data)) {
          setTracks(data)
        }
      })
      .catch(err => console.log(err))
      .finally(() => setLoading(false))

  }, [])

  return (

    <div className="main-content">

      <div className="topbar">
        <div>
          <h2>My Tracking 📊</h2>
          <p>Track your daily food consumption.</p>
        </div>
      </div>

      <div className="tracking-container">

        <h2>Today's Food Activity</h2>

        {loading ? (
          <p>Loading your food history...</p>
        ) : tracks.length === 0 ? (

          <div className="empty-track">
            <h3>🍎 No food tracked yet!</h3>
            <p>Start adding food from your Food Library.</p>
          </div>

        ) : (

          <div className="tracking-grid">

            {tracks.map((item) => (

              <div className="tracking-card" key={item._id}>

                <img
                  src={item.foodId?.image}
                  alt={item.foodId?.name}
                />

                <div className="tracking-info">

                  <h3>{item.foodId?.name || "Food"}</h3>

                  <p>Quantity: {item.quantity} g</p>

                  <h4>
                    Calories: {
                      item.foodId
                        ? Math.round(
                            item.foodId.calories *
                            item.quantity /
                            item.foodId.servingSize
                          )
                        : 0
                    } kcal
                  </h4>

                  <p>Date: {item.date}</p>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  )
}

export default Tracking