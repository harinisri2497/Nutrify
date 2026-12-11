import { useEffect, useState } from 'react'
import '../App.css'

function Food() {

  const [foods, setFoods] = useState([])
  const handleTrackFood = async (food) => {

  const quantity = prompt(`Enter quantity of ${food.name} in grams:`)

  if (!quantity || Number(quantity) <= 0) {
    alert("Please enter a valid quantity")
    return
  }

  const token = localStorage.getItem('token')

  try {

    const response = await fetch('http://localhost:3000/add', {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },

      body: JSON.stringify({
        foodId: food._id,
        quantity: Number(quantity)
      })
    })

    const data = await response.json()

    if (response.ok) {
      alert("Food added to your track successfully!")
    } else {
      alert(data.message)
    }

  }
  catch(err) {
    console.log(err)
    alert("Something went wrong")
  }

}

  useEffect(() => {

    const token = localStorage.getItem('token')

    fetch('http://localhost:3000/foods', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => {

        console.log(data)

        if (Array.isArray(data)) {
          setFoods(data)
        } else {
          console.log("Error:", data.message)
        }

      })
      .catch(err => console.log(err))

  }, [])

  return (
    <div className="main-content">

      <div className="topbar">
        <div>
          <h2>Food Library 🍎</h2>
          <p>Explore different foods and their nutritional values.</p>
        </div>
      </div>

      <div className="food-grid">

        {foods.map((food) => (

          <div className="food-card" key={food._id}>

            <img src={food.image} alt={food.name} />

            <div className="food-info">

              <h3>{food.name}</h3>

              <p>{food.category}</p>

              <h4>
                {food.calories} kcal
                <small> / {food.servingSize}{food.servingUnit}</small>
              </h4>

              <div className="nutrition-details">
                <p>Protein: {food.protein} g</p>
                <p>Carbs: {food.carbs} g</p>
                <p>Fiber: {food.fiber} g</p>
              </div>

              <button
  className="track-btn"
  onClick={() => handleTrackFood(food)}
>
  + Track Food
</button>

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Food