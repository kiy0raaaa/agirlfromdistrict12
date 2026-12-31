export default function LockIcon({ open = false }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={open ? 'text-d1' : 'text-ember'}
    >
      <rect x="4" y="12" width="20" height="14" stroke="currentColor" strokeWidth="2" />
      <path
        d={open ? 'M9 12V8a5 5 0 0 1 9.6-2' : 'M9 12V8a5 5 0 0 1 10 0v4'}
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  )
}