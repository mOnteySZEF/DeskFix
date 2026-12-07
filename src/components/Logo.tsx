import './Logo.css'

export default function Logo() {
  return (
    <span className="logo">
      <svg className="logo__icon" viewBox="0 0 32 40" fill="none" aria-hidden="true">
        <rect x="1.5" y="5" width="29" height="33.5" rx="5" stroke="currentColor" strokeWidth="2" />
        <rect x="9" y="1.5" width="14" height="7" rx="2.5" fill="#0f1a1c" stroke="currentColor" strokeWidth="2" />
        <path d="M8 21h9M8 28.5h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="logo__text">HELPCENTRE</span>
    </span>
  )
}
