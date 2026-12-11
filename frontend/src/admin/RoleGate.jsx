import { Navigate } from 'react-router-dom'
import { getUser, logout } from '../api'
import useApi from '../useApi'

// Asks the backend for the role, then allows or redirects
function CheckRole({ role, children }) {
  const { data, error } = useApi('/profile')

  if (error) {
    return (
      <div className="auth">
        <div className="card">
          <p className="error">{error}</p>
          <button onClick={() => { logout(); window.location.assign('/login') }}>Back to login</button>
        </div>
      </div>
    )
  }
  if (!data) return <p className="auth">Loading…</p>
  if (data.role !== role) return <Navigate to={data.role === 'admin' ? '/admin' : '/'} replace />
  return children
}

export default function RoleGate(props) {
  if (!getUser()) return <Navigate to="/login" replace />
  return <CheckRole {...props} />
}
