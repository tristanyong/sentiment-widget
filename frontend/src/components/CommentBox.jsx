// Controlled input — value and onChange come from Widget
export default function CommentInput({ value, onChange, disabled }) {
  return (
    <input
      type="text"
      value={value}
      readOnly={disabled}
      onChange={e => onChange(e.target.value)}
      placeholder="Enter your comment"
      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600
        bg-white dark:bg-gray-800 text-gray-900 dark:text-white
        placeholder-gray-400 dark:placeholder-gray-500
        focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
    />
  )
}
