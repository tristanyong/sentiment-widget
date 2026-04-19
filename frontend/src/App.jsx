import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import Widget from './components/Widget'
import LoginPage from './components/LoginPage'

function AppRoutes() {
  const { isAuthenticated, authEnabled } = useAuth()

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300 overflow-auto">
      {!authEnabled || isAuthenticated ? <Widget /> : <LoginPage />}
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </ThemeProvider>
  )
}
