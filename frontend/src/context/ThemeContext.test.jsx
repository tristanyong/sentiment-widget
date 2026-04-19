import { render, screen, fireEvent } from '@testing-library/react'
import { ThemeProvider } from './ThemeContext'
import { useTheme } from './ThemeContext'

// Helper component to expose context values in tests
function TestConsumer() {
  const { isDark, toggle } = useTheme()
  return (
    <button onClick={toggle}>
      {isDark ? 'dark' : 'light'}
    </button>
  )
}

describe('ThemeContext', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  it('defaults to light mode', () => {
    render(<ThemeProvider><TestConsumer /></ThemeProvider>)
    expect(screen.getByRole('button')).toHaveTextContent('light')
  })

  it('toggles to dark mode and applies class to <html>', () => {
    render(<ThemeProvider><TestConsumer /></ThemeProvider>)
    fireEvent.click(screen.getByRole('button'))
    expect(document.documentElement).toHaveClass('dark')
  })

  it('persists preference in localStorage', () => {
    render(<ThemeProvider><TestConsumer /></ThemeProvider>)
    fireEvent.click(screen.getByRole('button'))
    expect(localStorage.getItem('theme')).toBe('dark')
  })
})
