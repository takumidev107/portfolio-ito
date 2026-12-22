export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg className={`brand-emblem ${className}`} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="30.5" stroke="currentColor" strokeOpacity=".48" />
      <circle cx="32" cy="32" r="26.5" stroke="currentColor" strokeOpacity=".16" />
      <path d="M20 44V20h13c14 0 14 18 0 18h-6v6M27 31h6c5 0 5-5 0-5h-6v5Z" fill="currentColor" />
      <path d="m37 37 7 7M18 48h28" stroke="currentColor" strokeWidth="1.3" />
      <path d="M32 0v5m0 54v5M0 32h5m54 0h5" stroke="currentColor" />
    </svg>
  );
}
