export function ClocheIllustration() {
  return (
    <svg
      viewBox="0 0 200 256"
      className="w-full h-64"
      role="img"
      aria-label="Bandeja de catering"
    >
      <rect width="200" height="256" fill="#fef3c7" />
      <circle cx="100" cy="120" r="78" fill="#fde68a" />
      <circle cx="100" cy="52" r="9" fill="#92400e" />
      <path d="M32 156a68 68 0 0 1 136 0z" fill="#facc15" stroke="#92400e" strokeWidth="5" />
      <path d="M52 134a48 48 0 0 1 30-32" fill="none" stroke="#fffbeb" strokeWidth="6" strokeLinecap="round" />
      <rect x="18" y="156" width="164" height="14" rx="7" fill="#92400e" />
      <rect x="40" y="176" width="120" height="8" rx="4" fill="#b45309" />
      <path d="M70 34c-6-8 6-12 0-20M100 28c-6-8 6-12 0-20M130 34c-6-8 6-12 0-20" fill="none" stroke="#d6a758" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function EventTableIllustration() {
  return (
    <svg
      viewBox="0 0 200 256"
      className="w-full h-64"
      role="img"
      aria-label="Mesa de evento"
    >
      <rect width="200" height="256" fill="#dcfce7" />
      <path d="M0 70q25 22 50 0t50 0 50 0 50 0" fill="none" stroke="#facc15" strokeWidth="6" />
      <g fill="#ef4444"><circle cx="25" cy="92" r="7" /><circle cx="75" cy="92" r="7" /></g>
      <g fill="#3b82f6"><circle cx="50" cy="74" r="7" /><circle cx="100" cy="74" r="7" /></g>
      <g fill="#facc15"><circle cx="125" cy="92" r="7" /><circle cx="175" cy="92" r="7" /></g>
      <path d="M20 160h160l-14 70H34z" fill="#fff" stroke="#166534" strokeWidth="5" strokeLinejoin="round" />
      <rect x="14" y="150" width="172" height="14" rx="7" fill="#166534" />
      <g stroke="#166534" strokeWidth="4" fill="#fff" strokeLinecap="round">
        <path d="M62 112l8 38h-24l8-38z" />
        <path d="M138 112l8 38h-24l8-38z" />
        <path d="M100 118v32M88 150h24" />
      </g>
      <circle cx="100" cy="112" r="10" fill="#facc15" stroke="#166534" strokeWidth="4" />
    </svg>
  );
}
