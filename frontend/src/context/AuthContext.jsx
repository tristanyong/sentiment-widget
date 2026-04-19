import { createContext, useContext, useState, useCallback } from 'react'
import { loginRequest } from '../api/auth'

const AuthContext = createContext()

// Vite exposes env vars prefixed with VITE_ at build time
// AUTH_ENABLED=false skips login entirely and uses a local dev session
const AUTH_ENABLED = import.meta.env.VITE_AUTH_ENABLED !== 'false'

// Dev session injected when AUTH_ENABLED=false
const DEV_USER = { userId: 'admin-user', username: 'admin' }

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    if (!AUTH_ENABLED) {
      localStorage.setItem('user_id', DEV_USER.userId)
      localStorage.setItem('username', DEV_USER.username)
      return DEV_USER
    }

    const userId = localStorage.getItem('user_id')
    const username = localStorage.getItem('username')
    if (!userId || !username) return null
    return { userId, username }
  })
  const [authError, setAuthError] = useState('')
  const [loading, setLoading] = useState(false)

  const isAuthenticated = Boolean(user?.userId)

  /**
   * In dev mode (AUTH_ENABLED=false): no-op, already authenticated
   * In prod: calls POST /api/login and stores user info
   */
  const login = useCallback(async (username, password) => {
    if (!AUTH_ENABLED) return // dev bypass — should never be called but guard anyway

    setLoading(true)
    setAuthError('')
    try {
      const { userId, username: returnedUsername } = await loginRequest(username, password)
      localStorage.setItem('user_id', userId)
      localStorage.setItem('username', returnedUsername)
      setUser({ userId, username: returnedUsername })
    } catch (err) {
      setAuthError(err.message || 'Login failed.')
    } finally {
      setLoading(false)
    }
  }, [])

  /**
   * In dev mode: just clears the dev token (can re-login instantly)
   * In prod: clears local user info
   */
  const logout = useCallback(async () => {
    if (!AUTH_ENABLED) {
      localStorage.removeItem('user_id')
      localStorage.removeItem('username')
      setUser(null)
      return
    }
    localStorage.removeItem('user_id')
    localStorage.removeItem('username')
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      user,
      login,
      logout,
      authError,
      loading,
      authEnabled: AUTH_ENABLED  // expose so UI can conditionally render hints
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
