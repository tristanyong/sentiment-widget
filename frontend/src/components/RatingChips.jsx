// RatingSelector is a pure controlled component — no internal state
// Parent (Widget) owns the selected value and passes onSelect to update it

export default function RatingSelector({ selected, onSelect, values, disabled }) {
  const ratingValues = values || [1, 2, 3, 4, 5]
  return (
    <div className="flex gap-3 mb-4">
      {ratingValues.map(n => (
        <button
          key={n}
          disabled={disabled}
          onClick={() => onSelect(n)}
          className={`w-12 h-12 rounded-lg border text-lg font-semibold transition-colors
            ${selected === n
              ? 'bg-gray-400 dark:bg-gray-600 border-gray-400 text-white'
              : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200'
            } hover:border-gray-400`}
        >
          {n}
        </button>
      ))}
    </div>
  )
}
