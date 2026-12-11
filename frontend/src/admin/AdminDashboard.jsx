import { Link } from 'react-router-dom'
import useApi from '../useApi'

export default function AdminDashboard() {
  const users = useApi('/uses')
  const foods = useApi('/foods')
  const count = (result) => (result.data ? result.data.length : result.error ? '–' : '…')

  return (
    <>
      <header className="top"><h1>Admin Dashboard</h1></header>
      {(users.error || foods.error) && <p className="error">{users.error || foods.error}</p>}
      <div className="grid">
        <Link className="card tile" to="/admin/users">
          <b>{count(users)}</b>Registered users<span>Manage users →</span>
        </Link>
        <Link className="card tile" to="/admin/foods">
          <b>{count(foods)}</b>Food items<span>Manage foods →</span>
        </Link>
      </div>
    </>
  )
}
