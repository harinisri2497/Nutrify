import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../api'

const inputs = [['name', 'Name', 'text'], ['Age', 'Age', 'number'], ['email', 'Email', 'email'], ['password', 'Password', 'password'], ['height', 'Height (cm)', 'number'], ['weight', 'Weight (kg)', 'number']]

export default function Register() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const form = Object.fromEntries(new FormData(e.target))
    for (const key of ['Age', 'height', 'weight']) form[key] = Number(form[key])
    setBusy(true)
    setError('')
    try {
      await api('/register', { ...form, role: 'user' })
      navigate('/login', { state: { message: 'Account created. Please log in.' } })
    } catch (err) {
      setError(`${err.message} This email may already be registered.`)
    }
    setBusy(false)
  }

  return (
    <div className="auth">
      <form className="card" onSubmit={submit}>
        <h1>Create account</h1>
        {inputs.map(([name, label, type]) => (
          <label key={name}>{label}
            <input name={name} type={type} required
              min={name === 'Age' ? 18 : type === 'number' ? 1 : undefined}
              minLength={name === 'password' ? 8 : name === 'name' ? 3 : undefined}
              step={type === 'number' ? 'any' : undefined} />
          </label>
        ))}
        {error && <p className="error">{error}</p>}
        <button disabled={busy}>{busy ? 'Creating…' : 'Register'}</button>
        <p>Have an account? <Link to="/login">Log in</Link></p>
      </form>
    </div>
  )
}
