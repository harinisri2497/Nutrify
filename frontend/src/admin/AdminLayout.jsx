import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { logout } from '../api'

export default function AdminLayout() {
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>🥗 Nutrify Admin</h2>
        <nav>
          <NavLink to="/admin" end>Dashboard</NavLink>
          <NavLink to="/admin/foods">Manage Foods</NavLink>
          <NavLink to="/admin/add-food">Add Food</NavLink>
          <NavLink to="/admin/users">Manage Users</NavLink>
          <button onClick={handleLogout}>Logout</button>
        </nav>
      </aside>
      <main><Outlet /></main>
    </div>
  )
}
