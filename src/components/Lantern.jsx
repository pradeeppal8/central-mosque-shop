import { useId } from 'react';

export default function Lantern({ className = '', chain = 40 }) {
  const uid = 'l' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const h = 120 + chain;
  return (
    <svg viewBox={`0 0 60 ${h}`} className={`lantern ${className}`} aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}g`} cx="50%" cy="55%" r="60%">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset=".55" stopColor="#f2cf7a" />
          <stop offset="1" stopColor="#b9893a" />
        </radialGradient>
        <radialGradient id={`${uid}h`}>
          <stop offset="0" stopColor="#f6d98a" stopOpacity=".55" />
          <stop offset="1" stopColor="#f6d98a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="30" cy={chain + 50} r="34" fill={`url(#${uid}h)`} />
      <line x1="30" y1="0" x2="30" y2={chain} stroke="#B7A771" strokeWidth="1.5" />
      <g transform={`translate(0 ${chain})`} fill="#B7A771">
        <circle cx="30" cy="4" r="4" fill="none" stroke="#B7A771" strokeWidth="1.5" />
        <path d="M17 20 30 8l13 12z" />
        <rect x="14" y="20" width="32" height="4" rx="1" />
        <path d="M17 24h26l5 46H12z" fill={`url(#${uid}g)`} />
        <path d="M17 24h26l5 46H12z M24 24l-3 46 M36 24l3 46 M30 24v46" fill="none" stroke="#9b8a52" strokeWidth="1.3" />
        <path d="M23 40a7 9 0 0 1 14 0v18H23z" fill="none" stroke="#9b8a52" strokeWidth="1" />
        <rect x="10" y="70" width="40" height="5" rx="1" />
        <path d="M18 75h24l-5 10H23z" />
        <rect x="28.5" y="85" width="3" height="10" />
        <circle cx="30" cy="98" r="3" />
      </g>
    </svg>
  );
}
