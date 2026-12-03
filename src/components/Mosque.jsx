// Decorative mosque silhouette (pure SVG, no external images).

const dome = (cx, y, w, h) => {
  const l = cx - w / 2;
  const r = cx + w / 2;
  return `M${l},${y} C${l - w * 0.1},${y - h * 0.45} ${cx - w * 0.14},${y - h * 0.78} ${cx},${y - h} C${cx + w * 0.14},${y - h * 0.78} ${r + w * 0.1},${y - h * 0.45} ${r},${y} Z`;
};

const arch = (x, base, w, h) => `M${x},${base} V${base - h + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w},${base - h + w / 2} V${base} Z`;

function Minaret({ x, top, base = 260, w = 14 }) {
  const span = base - top;
  return (
    <g>
      <rect x={x - w / 2} y={top} width={w} height={span} />
      <rect x={x - w / 2 - 4} y={top + span * 0.32} width={w + 8} height={5} />
      <rect x={x - w / 2 - 3} y={top + span * 0.62} width={w + 6} height={4} />
      <rect x={x - w / 2 - 3} y={top - 4} width={w + 6} height={5} />
      <path d={dome(x, top - 3, w + 2, 22)} />
      <rect x={x - 0.9} y={top - 40} width={1.8} height={16} />
      <circle cx={x} cy={top - 42} r={2.6} />
    </g>
  );
}

export default function Mosque({ className = '', color = 'currentColor', windowColor = 'rgba(0,0,0,.28)' }) {
  const lowerWindows = [];
  for (let x = 140; x <= 650; x += 26) {
    if (x > 250 && x < 540) continue;
    lowerWindows.push(<path key={`lw${x}`} d={arch(x, 248, 11, 26)} />);
  }
  const hallWindows = [290, 320, 460, 490].map((x) => <path key={`hw${x}`} d={arch(x, 232, 16, 40)} />);
  const drumWindows = [352, 372, 392, 412, 432].map((x) => <path key={`dw${x}`} d={arch(x, 160, 10, 18)} />);

  return (
    <svg viewBox="0 0 800 260" className={className} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g fill={color}>
        <Minaret x={84} top={62} />
        <Minaret x={716} top={62} />
        <Minaret x={246} top={104} w={11} />
        <Minaret x={554} top={104} w={11} />
        <rect x={112} y={198} width={576} height={62} />
        <rect x={258} y={160} width={284} height={100} />
        <rect x={338} y={136} width={124} height={30} />
        <path d={dome(400, 139, 152, 112)} />
        <rect x={399} y={6} width={2.2} height={24} />
        <path d="M400 0a6 6 0 1 0 5 9 4.6 4.6 0 1 1-5-9z" />
        <rect x={286} y={150} width={58} height={14} />
        <rect x={456} y={150} width={58} height={14} />
        <path d={dome(315, 152, 62, 50)} />
        <path d={dome(485, 152, 62, 50)} />
        <rect x={314} y={88} width={2} height={16} />
        <rect x={484} y={88} width={2} height={16} />
        <path d={dome(168, 200, 46, 36)} />
        <path d={dome(632, 200, 46, 36)} />
      </g>
      <g fill={windowColor}>
        {lowerWindows}
        {hallWindows}
        {drumWindows}
        <path d={arch(378, 260, 44, 74)} />
      </g>
    </svg>
  );
}

export function LogoMark({ size = 36, className = '' }) {
  return (
    <svg width={size} height={size * 0.85} viewBox="0 0 48 41" className={className} fill="currentColor" aria-hidden="true">
      <path d="M24 3.5c.6 0 1 .4 1 1v3.2c6.2 1.4 11 6.2 11 13.3H12c0-7.1 4.8-11.9 11-13.3V4.5c0-.6.4-1 1-1z" />
      <rect x="10" y="22.5" width="28" height="14.5" />
      <rect x="3.5" y="13" width="4.5" height="24" />
      <path d="M5.75 5.5 8.6 12H2.9z" />
      <rect x="40" y="13" width="4.5" height="24" />
      <path d="M42.25 5.5 45.1 12h-5.7z" />
      <rect x="1" y="37.5" width="46" height="3" rx="1" />
      <path d="M21 37v-6a3 3 0 0 1 6 0v6z" fill="var(--logo-door, #1E1E1E)" />
    </svg>
  );
}
