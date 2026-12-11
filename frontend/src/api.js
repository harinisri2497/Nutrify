const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '')

export const logout = () => localStorage.removeItem('token')

// Read the user's id from the JWT (the backend verifies the token itself)
export function getUser() {
  try {
    const part = localStorage.getItem('token').split('.')[1]
    return JSON.parse(atob(part.replace(/-/g, '+').replace(/_/g, '/')))
  } catch {
    return null
  }
}

export async function api(path, body) {
  const token = localStorage.getItem('token')
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = `Bearer ${token}`

  let res
  try {
    res = await fetch(BASE + path, {
      method: body ? 'POST' : 'GET',
      headers,
      body: body && JSON.stringify(body),
     signal: AbortSignal.timeout(60000),
    })
  } catch {
    throw new Error('No response from the server. Check that the backend is running.')
  }

  const text = await res.text() // the rate limiter replies with plain text
  let data
  try { data = JSON.parse(text) } catch { data = { message: text } }

  if (res.status === 401 && token) {
    logout()
    window.location.assign('/login')
  }
  if (!res.ok) throw new Error(data.message || 'Request failed')
  return data
}
