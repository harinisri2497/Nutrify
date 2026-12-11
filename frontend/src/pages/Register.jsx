import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../App.css'

function Register() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    Age: '',
    email: '',
    password: '',
    height: '',
    weight: '',
    role: 'user'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {

      const response = await fetch('http://localhost:3000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          Age: Number(formData.Age),
          height: Number(formData.height),
          weight: Number(formData.weight)
        })
      })

      const data = await response.json()

      if (response.ok) {
        alert('Registration successful! Please login.')
        navigate('/login')
      } else {
        alert(data.message || 'Registration failed')
      }

    } catch (err) {
      console.log(err)
      alert('Unable to connect to server')
    }
  }

  return (

    <div className="auth-container">

      <form className="auth-form" onSubmit={handleSubmit}>

        <h1>🥗 Nutrify</h1>
        <h2>Create Account</h2>
        <p>Join Nutrify and start your healthy journey!</p>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="Age"
          placeholder="Age"
          value={formData.Age}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password (minimum 8 characters)"
          value={formData.password}
          onChange={handleChange}
          minLength="8"
          required
        />

        <input
          type="number"
          name="height"
          placeholder="Height in cm"
          value={formData.height}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="weight"
          placeholder="Weight in kg"
          value={formData.weight}
          onChange={handleChange}
          required
        />

        <button type="submit">Register</button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>

      </form>

    </div>

  )
}

export default Register