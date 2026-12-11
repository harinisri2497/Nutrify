import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../App.css'

function Login() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: '',
    password: ''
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

      const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok) {

        // Store JWT token
        localStorage.setItem('token', data.Token)

        alert('Login successful!')

        navigate('/')

      } else {
        alert(data.message || 'Invalid email or password')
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

        <h2>Welcome Back!</h2>

        <p>Login to continue your healthy journey.</p>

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
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>

        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>

      </form>

    </div>

  )
}

export default Login