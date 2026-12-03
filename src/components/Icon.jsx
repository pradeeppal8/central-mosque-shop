const paths = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>,
  cart: <><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6" /><circle cx="10" cy="20" r="1.4" /><circle cx="17" cy="20" r="1.4" /></>,
  heart: <path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z" />,
  trash: <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />,
  check: <path d="m5 12 5 5 9-10" />,
  rewind: <path d="M11 6 4 12l7 6zM20 6l-7 6 7 6z" />,
  forward: <path d="m13 6 7 6-7 6zM4 6l7 6-7 6z" />,
  stop: <rect x="6" y="6" width="12" height="12" rx="1" />,
  volumeX: <path d="M4 9h4l5-4v14l-5-4H4zM16 9.5l5 5M21 9.5l-5 5" />,
  kaaba: <><path d="M4 8l8-4 8 4v9l-8 4-8-4z" /><path d="M4 8l8 4 8-4M12 12v9M4 11l8 4 8-4" /></>,
  prayer: <><circle cx="12" cy="5" r="2" /><path d="M6 21h12M8 21l2-7 2 3h4M10 14l1-5 3 2M14 11l1.5 4" /></>,
  bookmark:<path d="M6 3.5h12v17l-6-4.5-6 4.5z" />,
  checkCircle: <><circle cx="12" cy="12" r="9" /><path d="m8 12.5 2.7 2.7L16 9.8" /></>,
  xCircle: <><circle cx="12" cy="12" r="9" /><path d="m9 9 6 6M15 9l-6 6" /></>,
  alertTriangle: <><path d="M12 3.5 2.5 20h19z" /><path d="M12 10v4.5M12 17.2h.01" /></>,
  infoCircle: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5.5M12 7.8h.01" /></>,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronsRight: <path d="m6 7 5 5-5 5M13 7l5 5-5 5" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowLeft: <path d="M19 12H5M11 6l-6 6 6 6" />,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />,
  truck: <><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" /><circle cx="7" cy="18" r="1.8" /><circle cx="17" cy="18" r="1.8" /></>,
  refresh: <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" />,
  shield: <><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="m9 12 2 2 4-4" /></>,
  award: <><circle cx="12" cy="9" r="6" /><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7" /></>,
  grid: <><rect x="4" y="4" width="7" height="7" rx="1" /><rect x="13" y="4" width="7" height="7" rx="1" /><rect x="4" y="13" width="7" height="7" rx="1" /><rect x="13" y="13" width="7" height="7" rx="1" /></>,
  list: <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />,
  minus: <path d="M5 12h14" />,
  plus: <path d="M12 5v14M5 12h14" />,
  mapPin: <><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  bell: <path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0" />,
  help: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17h.01" /></>,
  logout: <path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10" />,
  card: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h4" /></>,
  box: <><path d="M3 7l9-4 9 4v10l-9 4-9-4z" /><path d="M3 7l9 4 9-4M12 11v10" /></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  edit: <path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  handHeart: <><path d="M12 9s-3-2-3-4a1.7 1.7 0 0 1 3-1 1.7 1.7 0 0 1 3 1c0 2-3 4-3 4z" /><path d="M3 14h3l4 2h4a1.5 1.5 0 0 1 0 3H9M6 14v6M13.5 18.5l5-3a1.5 1.5 0 0 1 2 2l-6 3.5H6" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .6 3.5 2.3 3.5 5.5" /></>,
  moon: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />,
  filter: <path d="M4 5h16l-6 8v6l-4-2v-4z" />,
  lock: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  home: <><path d="M3 11 12 4l9 7" /><path d="M5 10v10h5v-6h4v6h5V10" /></>,
  tag: <><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.5" /></>,
  barChart: <path d="M4 20V10M10 20V4M16 20v-8M21 20H3" />,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></>,
  rupee: <path d="M7 4h11M7 9h11M14 4c3.5 0 3.5 10 0 10H7l8 7" />,
  trophy: <><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5a3 3 0 0 0 3.5 4M16 6h3.5a3 3 0 0 1-3.5 4" /><path d="M12 13v4M8 21h8M9.5 17h5v4h-5z" /></>,
  download: <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />,
  trendUp: <path d="M12 19V5M6 11l6-6 6 6" />,
  trendDown: <path d="M12 5v14M6 13l6 6 6-6" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  // Prayer-time icons (Fajr / Zuhr / Asr / Maghrib / Isha)
  sunrise: <path d="M2.5 16h19M7 16a5 5 0 0 1 10 0M12 4.5v2.5M4.6 8.6l1.8 1.8M19.4 8.6l-1.8 1.8M2.5 12.5H5M19 12.5h2.5M12 22v-4M9.8 19.8 12 17.6l2.2 2.2" />,
  sunset: <path d="M2.5 16h19M7 16a5 5 0 0 1 10 0M12 4.5v2.5M4.6 8.6l1.8 1.8M19.4 8.6l-1.8 1.8M2.5 12.5H5M19 12.5h2.5M12 17.6v4M9.8 19.8 12 22l2.2-2.2" />,
  cloudSun: <><path d="M7 20h9.5a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.6 1.2A3 3 0 0 0 7 20z" /><path d="M14.2 9.3a3.2 3.2 0 0 1 5.6 2.4M17 3.5v1.8M21.6 6.7l-1.3 1.2M12.4 6.7l1.3 1.2M22.5 11.3h-1.6" /></>,
  play: <path d="M8 5v14l11-7z" />,
  pause: <path d="M7 5h3v14H7zM14 5h3v14h-3z" />,
  volume: <path d="M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />,
  quranStand: <><path d="M3 6.5c3.2-1.3 6.4-1 9 1.2 2.6-2.2 5.8-2.5 9-1.2v6.5c-3.2-1.3-6.4-1-9 1.2-2.6-2.2-5.8-2.5-9-1.2z" /><path d="M12 7.7v6.5M6 16l12 5M18 16 6 21" /></>,
  donationBox: <><rect x="3.5" y="11" width="17" height="9.5" rx="1.2" /><path d="M9.5 14.5h5M12 2.5v5.5M9.3 5.5 12 8.2l2.7-2.7M3.5 11l2.5-3h12l2.5 3" /></>,
  heartHands: <><path d="M12 9.5s-3-2-3-4a1.7 1.7 0 0 1 3-1 1.7 1.7 0 0 1 3 1c0 2-3 4-3 4z" /><path d="M2.5 13.5 6 11l4 3.5a1.5 1.5 0 0 1-2 2.2L6.5 15.5M21.5 13.5 18 11l-4 3.5a1.5 1.5 0 0 0 2 2.2l1.5-1.2M6 11l-.5 9M18 11l.5 9" /></>,
  dove: <><path d="M4 15c4 1 7 0 9-3l2-4c.6-1.2 2-1.8 3.2-1.2L21 8l-2.2.8-.6 2.4c-.9 3.6-4.2 6-8 5.8L4 16.5z" /><path d="M9 12.5 6 7c3 0 5.3 1.5 6.3 3.8" /><path d="M14 20h6M17 17v6" /></>,
  female: <><circle cx="12" cy="8.5" r="5" /><path d="M12 13.5V21M8.5 17.5h7" /></>,
  podium: <><circle cx="12" cy="5" r="2.2" /><path d="M8 11h8M6 11h12l-1.5 3h-9zM9 14l-1 7h8l-1-7" /></>,
  presentation: <><path d="M3 4h18M5 4v10h14V4M12 14v3M8 21l4-4 4 4M9 10l2-2 2 2 3-3" /></>,
  lantern: <><path d="M12 2v2M9 4h6l1 3H8zM8 7h8v9a4 4 0 0 1-8 0zM10 20h4" /><path d="M12 10v4" /></>,
  flower: <><circle cx="12" cy="12" r="2.2" /><path d="M12 9.8C10.5 7 10.5 4.5 12 3c1.5 1.5 1.5 4 0 6.8zM12 14.2c1.5 2.8 1.5 5.3 0 6.8-1.5-1.5-1.5-4 0-6.8zM9.8 12C7 13.5 4.5 13.5 3 12c1.5-1.5 4-1.5 6.8 0zM14.2 12c2.8-1.5 5.3-1.5 6.8 0-1.5 1.5-4 1.5-6.8 0z" /></>,
  calendarDown: <><rect x="4" y="4" width="16" height="16" rx="2.5" /><path d="M4 9h16M12 12v5M9.5 14.5 12 17l2.5-2.5" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
  facebook: <path d="M14 22v-8.5h2.9l.4-3.4H14V8c0-1 .3-1.6 1.7-1.6h1.8v-3a24 24 0 0 0-2.6-.2c-2.6 0-4.4 1.6-4.4 4.5v2.4H7.6v3.4h2.9V22z" />,
  tiktok: <path d="M16.6 5.8a4.3 4.3 0 0 1-1-2.8h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 1 0 4.9 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6z" />,
  quote: <path d="M4 18v-5.5C4 8.4 6.2 6 9.5 5.5l.5 1.8C8 8 7.2 9.4 7.2 11H10v7zm10 0v-5.5c0-4.1 2.2-6.5 5.5-7l.5 1.8c-2 .7-2.8 2.1-2.8 3.7H20v7z" />,
  send: <path d="M21 3 3 10.5l7 2.5 2.5 7zM21 3l-11 10" />,
  xLogo: <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" />,
  youtubeFill: <path fillRule="evenodd" d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12a31 31 0 0 0 .4 3.8 3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8zM10 15V9l5.2 3z" />,
  moonStar: <><path d="M15 4.5A8 8 0 1 0 19.5 17 6.5 6.5 0 0 1 15 4.5z" /><path d="m16.8 8.2.6 1.3 1.4.2-1 1 .2 1.4-1.2-.7-1.2.7.2-1.4-1-1 1.4-.2z" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
  twitter: <path d="M22 5.9c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.2-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.7a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.6.2-1.2.2-1.9.1.5 1.6 2 2.8 3.8 2.8A8.2 8.2 0 0 1 2 18.4a11.6 11.6 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.1z" />,
  linkedin: <path d="M5 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z" />,
  moonCircle: <><circle cx="12" cy="12" r="9.5" /><path d="M14.5 7.5a4.8 4.8 0 1 0 2 8.3 4 4 0 0 1-2-8.3z" /></>,
  mobile: <><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M11 18.5h2" /></>,
  youtube: <><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10 9 5 3-5 3z" /></>,
  gift: <><rect x="3" y="8" width="18" height="5" rx="1" /><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3.5 8 4s-1.5 4 4 4zm0 0s1.5-4.5 4-4 1.5 4-4 4z" /></>,
};

export default function Icon({ name, size = 20, fill = 'none', strokeWidth = 1.8, className = '', ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}

export function Stars({ rating, size = 14 }) {
  return (
    <span className="stars" aria-label={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon key={i} name="star" size={size} fill={i <= Math.round(rating) ? 'currentColor' : 'none'} strokeWidth={1.4} />
      ))}
    </span>
  );
}
