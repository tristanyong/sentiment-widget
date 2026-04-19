const BASE = import.meta.env.VITE_API_BASE_URL || '/api'
const API_KEY = import.meta.env.VITE_API_KEY

function apiKeyHeaders() {
  return {
    'Content-Type': 'application/json',
    ...(API_KEY ? { 'X-API-Key': API_KEY } : {})
  }
}

/**
 * POST /api/login
 * @returns {{ userId: string, username: string }}
 * @throws {Error} with user-facing message on 401/400
 */
export async function loginRequest(username, password) {
  const res = await fetch(`${BASE}/login`, {
    method: 'POST',
    headers: apiKeyHeaders(),
    body: JSON.stringify({ username, password })
  })
  const data = await res.json()
  console.log('Login response:', data)
  if (!res.ok) throw new Error(data.error || 'Login failed.')
  return data
}
