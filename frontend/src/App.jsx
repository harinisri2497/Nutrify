import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import Food from './pages/Food'
import './App.css'
import Tracking from './pages/Tracking'
import Profile from './pages/Profile'
import Register from './pages/Register'
import Login from './pages/Login'

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token')

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return children
}

function Dashboard() {
  return (
    <div className="main-content">
      <header className="topbar">
        <div>
          <h2>Dashboard</h2>
          <p>Welcome back! Let's check your nutrition today.</p>
        </div>
      </header>

      <section className="welcome">
        <h1>Eat Healthy, Live Better! 🌱</h1>
        <p>Track your food and maintain a healthy lifestyle.</p>
      </section>

      <h2>Welcome to Nutrify!</h2>
      <p>Explore your food library to get started.</p>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <aside className="sidebar">
          <h2 className="logo">🥗 Nutrify</h2>

          <p className="menu-title">MENU</p>

          <nav>
            <Link to="/">▦ Dashboard</Link>
            <Link to="/food">🍎 Food Library</Link>
            <Link to="/tracking">📊 My Tracking</Link>
            <Link to="/profile">👤 Profile</Link>
          </nav>

          <div className="sidebar-bottom">
            <Link to="/">⚙ Settings</Link>
          <Link
  to="/login"
  onClick={() => localStorage.removeItem('token')}
>
  ↪ Logout
</Link>
          </div>
        </aside>

     <Routes>

  {/* Public Pages */}
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />

  {/* Protected Pages */}
  <Route path="/" element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  } />

  <Route path="/food" element={
    <ProtectedRoute>
      <Food />
    </ProtectedRoute>
  } />

  <Route path="/tracking" element={
    <ProtectedRoute>
      <Tracking />
    </ProtectedRoute>
  } />

  <Route path="/profile" element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  } />

</Routes>

      </div>
    </BrowserRouter>
  )
}

export default App