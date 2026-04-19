// receives data as props from Widget
import { useState } from 'react'

export default function Summary({ data }) {
  const { totalSubmissions, averageRating, comments } = data
  const [viewableLength, setViewableLength] = useState(10)

  return (
    <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
      <h2 className="font-bold text-gray-900 dark:text-white mb-2">Summary</h2>
      <p className="text-gray-700 dark:text-gray-300">Total submissions: {totalSubmissions}</p>
      <p className="text-gray-700 dark:text-gray-300">Average rating: {averageRating}</p>

      {comments?.length > 0 && (
        <ul className="mt-4 space-y-1 list-disc list-inside">
          {comments.slice(0, viewableLength).map((c, i) => i <= viewableLength && (
            <li key={i} className="text-gray-600 dark:text-gray-400">{c}</li>
          ))}
        </ul>
      )}
      {comments?.length > viewableLength && (
          <button 
          onClick={() => setViewableLength(viewableLength + 10)}
          className="mt-2 text-blue-600 dark:text-blue-400 hover:underline"
          >
          Show more
          </button>
      )}
    </div>
  )
}
