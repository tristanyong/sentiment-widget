// All API calls live here — components never call fetch() directly
// Requests include X-API-Key header for backend access

const BASEURL = import.meta.env.VITE_API_BASE_URL || '/api'
const API_KEY = import.meta.env.VITE_API_KEY

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    ...(API_KEY ? { 'X-API-Key': API_KEY } : {})
  }
}

export async function submitFeedback({ rating, comment, userID }) {
  const res = await fetch(`${BASEURL}/submit`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ rating, comment, userID })
  })
  if (res.status === 401) throw new Error('UNAUTHORIZED')
  if (!res.ok) throw new Error('Submit failed')
  return res.json()
}

export async function fetchSummary() {
  const res = await fetch(`${BASEURL}/summary`, {
    headers: authHeaders()
  })
  if (res.status === 401) throw new Error('UNAUTHORIZED')
  if (!res.ok) throw new Error('Fetch summary failed')
  return res.json()
  // Expected shape: { totalSubmissions, averageRating, comments: [] }
}
