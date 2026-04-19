import { useTheme } from '../context/ThemeContext'

// Reads and calls toggle from ThemeContext — no props needed
export default function ThemeToggle() {
  const { isDark, toggle } = useTheme()

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="text-xl transition-transform hover:scale-110"
      style={{ fontSize: '0.8rem', color: isDark ? 'white' : 'black', border: isDark ? '1px solid white' : '1px solid black', padding: '0.5rem', borderRadius: '0.25rem' }}
    >
      Toggle Dark Mode {isDark ? '☀️' : '🌙'}
    </button>
  )
}
