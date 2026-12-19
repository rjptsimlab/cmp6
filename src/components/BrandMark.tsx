interface BrandMarkProps {
  className?: string;
}

/**
 * Minimal geometric brand emblem referencing an Awadh-inspired pointed arch
 * framed within an architectural square. Single color, clean stroke geometry.
 */
export function BrandMark({ className = 'w-6 h-6' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="23" height="23" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8.5 25.5V15.2C8.5 11.4 10.6 8.8 14 6.8C17.4 8.8 19.5 11.4 19.5 15.2V25.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <line x1="14" y1="6.8" x2="14" y2="25.5" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.45" />
    </svg>
  );
}
