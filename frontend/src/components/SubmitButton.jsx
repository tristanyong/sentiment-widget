// SubmitButton receives data as props from Widget

export default function SubmitButton({ handleSubmit, submitting }) {

  return (
      <button
        onClick={handleSubmit}
        disabled={submitting}
        className="w-full mt-4 py-3 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white font-medium hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 transition-colors"
      >
        {submitting ? 'Submitting...' : 'Submit'}
      </button>
  )
}
