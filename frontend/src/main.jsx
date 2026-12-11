import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { getUser, logout } from './api'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Foods from './pages/Foods'
import Tracking from './pages/Tracking'
import Profile from './pages/Profile'
import RoleGate from './admin/RoleGate'
import AdminLayout from './admin/AdminLayout'
import AdminDashboard from './admin/AdminDashboard'
import ManageFoods from './admin/ManageFoods'
import AddFood from './admin/AddFood'
import ManageUsers from './admin/ManageUsers'
import './styles.css'
import './admin/admin.css'

// User portal layout
function Layout() {
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>🥗 Nutrify</h2>
        <nav>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/foods">Food Library</NavLink>
          <NavLink to="/tracking">My Tracking</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          <button onClick={handleLogout}>Logout</button>
        </nav>
      </aside>
      <main><Outlet /></main>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<RoleGate key="user" role="user"><Layout /></RoleGate>}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/foods" element={<Foods />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
      <Route path="/admin" element={<RoleGate key="admin" role="admin"><AdminLayout /></RoleGate>}>
        <Route index element={<AdminDashboard />} />
        <Route path="foods" element={<ManageFoods />} />
        <Route path="add-food" element={<AddFood />} />
        <Route path="users" element={<ManageUsers />} />
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  </BrowserRouter>
)
