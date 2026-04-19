import { useState, useEffect } from 'react'
import RatingSelector from './RatingChips'
import CommentInput from './CommentBox'
import Summary from './SummaryPanel'
import SubmitButton from './SubmitButton'
import ThemeToggle from './ThemeToggle'
import { submitFeedback, fetchSummary } from '../api/feedback'
import { useAuth } from '../context/AuthContext'

export default function Widget() {
  const { logout, authEnabled, user } = useAuth()
  const [rating, setRating] = useState(null)
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [summary, setSummary] = useState(null)
  const [displayMessage, setMessage] = useState('')

  useEffect(() => {
    fetchSummary()
      .then(setSummary)
      .catch(err => {
        if (err.message === 'UNAUTHORIZED' && authEnabled) logout()
      })
  }, [authEnabled, logout])

  const handleSubmit = async () => {
    if (!rating) {
      setError('Please select a rating.')
      return
    }
    setError('')
    setSubmitting(true)
    try {
      await submitFeedback({ rating, comment, userID: user?.userId })
      setRating(null)
      setComment('')
      const updated = await fetchSummary()
      setSummary(updated)
    } catch (err) {
      if (err.message === 'UNAUTHORIZED' && authEnabled) {
        logout()
      } else {
        setError('Submission failed. Please try again.')
      }
    } finally {
      setMessage('Thank you for your feedback!')
      setTimeout(() => {
        setMessage('')
        setSubmitting(false)
      }, 3000)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-16 p-8 rounded-2xl shadow-lg bg-white dark:bg-gray-900">

      {/* Dev bypass banner — only visible when VITE_AUTH_ENABLED=false */}
      {!authEnabled && (
        <div className="mb-4 px-3 py-2 rounded-lg bg-yellow-100 dark:bg-yellow-900 border border-yellow-300 dark:border-yellow-700 text-yellow-800 dark:text-yellow-200 text-xs font-mono">
          ⚠️ Auth disabled — running as <strong>admin</strong>
        </div>
      )}
      {
        user && (
          <div className="flex items-center gap-3" style={{ justifyContent: 'flex-end', marginBottom: 10 }}>
            <div className="mb-4 px-3 py-2 rounded-lg bg-blue-100 dark:bg-blue-900 border border-blue-300 dark:border-blue-700 text-blue-800 dark:text-blue-200 text-xs font-mono">
              Logged in as: <strong>{user.username}</strong>
            </div>
            <button
              onClick={logout}
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
            >
              Logout
            </button>
          </div>
        )
      }
      <div className="flex items-center gap-3" style={{ justifyContent: 'flex-end', marginBottom: 10 }}>
        <ThemeToggle />
      </div>
      <div className="flex justify-between items-center mb-6" style={{ justifyContent: 'center', flexDirection: "column", gap: 5 }}>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Mini Sentiment Widget
        </h1>

      <RatingSelector disabled={submitting} selected={rating} onSelect={setRating} />
      <CommentInput disabled={submitting} value={comment} onChange={setComment} />
      </div>

      {error && (
        <p className="text-red-500 text-sm mt-2">{error}</p>
      )}
      {
        displayMessage && (
          <p className="text-green-500 text-sm mt-2">{displayMessage}</p>
        )
      }

      <SubmitButton handleSubmit={handleSubmit} submitting={submitting} />
      {summary && <Summary data={summary} />}
    </div>
  )
}
