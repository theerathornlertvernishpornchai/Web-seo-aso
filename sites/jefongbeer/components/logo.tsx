export function Logo() {
  return (
    <span className="logo-mark" aria-hidden>
      <svg viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M22 22h20l-2.2 16.2a7.8 7.8 0 0 1-15.6 0Z"
          fill="none"
          stroke="#e2b656"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M24 28h16" stroke="#e2b656" strokeWidth="1.2" opacity="0.7" />
        <circle cx="24" cy="18" r="4.2" fill="#f7fbff" />
        <circle cx="32" cy="15.5" r="5" fill="#e7f1ff" />
        <circle cx="40" cy="18" r="3.8" fill="#f7fbff" />
      </svg>
    </span>
  );
}
