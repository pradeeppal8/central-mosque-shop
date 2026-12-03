import { useId } from 'react';

// Product illustrations rendered as SVG so the shop works with zero image assets.
const GOLD = '#D2BE7E';

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, v));
  const r = c((n >> 16) + amt);
  const g = c(((n >> 8) & 255) + amt);
  const b = c((n & 255) + amt);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

const octagram = (cx, cy, s, props) => (
  <g transform={`translate(${cx} ${cy})`} {...props}>
    <rect x={-s} y={-s} width={s * 2} height={s * 2} />
    <rect x={-s} y={-s} width={s * 2} height={s * 2} transform="rotate(45)" />
  </g>
);

const ART = {
  mat: (fill, c, d) => (
    <g transform="rotate(-6 100 100)">
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} stroke={GOLD} strokeWidth="1.2">
          <line x1={55 + i * 8.2} y1="12" x2={55 + i * 8.2} y2="19" />
          <line x1={55 + i * 8.2} y1="177" x2={55 + i * 8.2} y2="184" />
        </g>
      ))}
      <rect x="50" y="18" width="100" height="160" rx="3" fill={fill} />
      <rect x="56" y="24" width="88" height="148" fill="none" stroke={GOLD} strokeWidth="2.2" />
      <rect x="61" y="29" width="78" height="138" fill="none" stroke={GOLD} strokeWidth=".8" strokeDasharray="3 2" />
      <path d="M74 160V80Q74 57 100 48Q126 57 126 80V160" fill={d} opacity=".55" />
      <path d="M68 160V78Q68 50 100 40Q132 50 132 78V160" fill="none" stroke={GOLD} strokeWidth="1.8" />
      <path d="M100 82l16 20-16 20-16-20z" fill="none" stroke={GOLD} strokeWidth="1.5" />
      <path d="M100 92l8 10-8 10-8-10z" fill={GOLD} />
      <path d="M84 140h32M89 146h22M94 152h12" stroke={GOLD} strokeWidth="1.2" />
      <circle cx="100" cy="60" r="3" fill={GOLD} />
    </g>
  ),
  book: (fill, c, d) => (
    <g>
      <rect x="60" y="26" width="96" height="148" rx="4" fill="#efe5cc" />
      <path d="M150 30v140" stroke="#d9cba6" strokeWidth="1" />
      <rect x="48" y="20" width="100" height="152" rx="5" fill={fill} />
      <rect x="48" y="20" width="13" height="152" rx="4" fill={d} />
      <rect x="68" y="30" width="72" height="132" rx="2" fill="none" stroke={GOLD} strokeWidth="1.6" />
      <rect x="72" y="34" width="64" height="124" rx="1" fill="none" stroke={GOLD} strokeWidth=".6" />
      {octagram(104, 90, 17, { fill: 'none', stroke: GOLD, strokeWidth: 1.6 })}
      <circle cx="104" cy="90" r="9" fill={GOLD} />
      <circle cx="104" cy="90" r="5" fill={d} />
      <path d="M84 134h40M90 141h28" stroke={GOLD} strokeWidth="1.5" />
      {[[74, 40], [134, 40], [74, 152], [134, 152]].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x} ${y - 4}l4 4-4 4-4-4z`} fill={GOLD} />
      ))}
      <path d="M118 172v12l4-3 4 3v-12" fill="#9c2f2f" />
    </g>
  ),
  tasbeeh: (fill, c, d) => {
    const beads = Array.from({ length: 30 }, (_, i) => {
      const a = Math.PI / 2 + 0.22 + (i / 29) * (Math.PI * 2 - 0.44);
      return [100 + 54 * Math.cos(a), 86 + 50 * Math.sin(a)];
    });
    return (
      <g>
        <ellipse cx="100" cy="86" rx="54" ry="50" fill="none" stroke={GOLD} strokeWidth="1" />
        {beads.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="6.4" fill={fill} />
            <circle cx={x - 2} cy={y - 2} r="1.8" fill="#fff" opacity=".5" />
          </g>
        ))}
        {[146, 157].map((y) => (
          <g key={y}>
            <circle cx="100" cy={y} r="5.6" fill={fill} />
            <circle cx="98" cy={y - 2} r="1.6" fill="#fff" opacity=".5" />
          </g>
        ))}
        <path d="M94 166h12l-2 10h-8z" fill={GOLD} />
        <path d="M96 176l-6 16M100 176v18M104 176l6 16M98 176l-3 17M102 176l3 17" stroke={GOLD} strokeWidth="1.4" />
        <circle cx="100" cy="137" r="4" fill={GOLD} />
      </g>
    );
  },
  gift: (fill, c, d) => (
    <g>
      <rect x="44" y="80" width="112" height="92" rx="4" fill={fill} />
      <rect x="38" y="64" width="124" height="22" rx="3" fill={d} />
      <rect x="92" y="64" width="16" height="108" fill={GOLD} />
      {octagram(68, 128, 9, { fill: 'none', stroke: GOLD, strokeWidth: 1.2 })}
      {octagram(132, 128, 9, { fill: 'none', stroke: GOLD, strokeWidth: 1.2 })}
      <path d="M100 64C82 32 58 44 72 62z" fill={GOLD} />
      <path d="M100 64c18-32 42-20 28-2z" fill={GOLD} />
      <path d="M100 64C88 44 72 50 78 60z" fill={shade(GOLD, -30)} />
      <path d="M100 64c12-20 28-14 22-4z" fill={shade(GOLD, -30)} />
      <circle cx="100" cy="64" r="7" fill={shade(GOLD, -20)} />
    </g>
  ),
  cap: (fill, c, d) => (
    <g>
      <path d="M44 134Q44 60 100 58Q156 60 156 134z" fill={fill} />
      <path d="M100 58v76M70 66q-10 30-10 68M130 66q10 30 10 68" stroke={GOLD} strokeWidth="1.2" fill="none" />
      {octagram(100, 96, 10, { fill: 'none', stroke: GOLD, strokeWidth: 1.3 })}
      <rect x="40" y="126" width="120" height="26" rx="5" fill={d} />
      <path d="M44 139l8-7 8 7 8-7 8 7 8-7 8 7 8-7 8 7 8-7 8 7 8-7 8 7 8-7 8 7" stroke={GOLD} strokeWidth="1.6" fill="none" />
    </g>
  ),
  compass: (fill, c, d) => (
    <g>
      <circle cx="100" cy="100" r="66" fill={fill} />
      <circle cx="100" cy="100" r="66" fill="none" stroke={GOLD} strokeWidth="3" />
      <circle cx="100" cy="100" r="56" fill="#f6f0e0" />
      <circle cx="100" cy="100" r="50" fill="none" stroke={GOLD} strokeWidth="1.2" />
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        const r1 = i % 6 === 0 ? 42 : 46;
        return (
          <line key={i} x1={100 + r1 * Math.cos(a)} y1={100 + r1 * Math.sin(a)} x2={100 + 50 * Math.cos(a)} y2={100 + 50 * Math.sin(a)} stroke={c} strokeWidth="1.2" />
        );
      })}
      <text x="100" y="72" textAnchor="middle" fontSize="13" fontFamily="Playfair Display, serif" fill={c}>N</text>
      <path d="M100 60l7 40h-14z" fill="#9c2f2f" />
      <path d="M100 140l7-40h-14z" fill={GOLD} />
      <circle cx="100" cy="100" r="5" fill={d} />
      <rect x="120" y="74" width="12" height="12" fill="#1E1E1E" />
      <rect x="120" y="77" width="12" height="2" fill={GOLD} />
    </g>
  ),
  attar: (fill, c, d) => (
    <g>
      <g transform="translate(46 40) scale(.62)">
        <path d="M70 90Q60 100 60 130Q60 168 100 168Q140 168 140 130Q140 100 130 90z" fill={shade(c, 30)} opacity=".85" />
        <rect x="88" y="66" width="24" height="26" fill={d} />
        <path d="M86 66 100 30l14 36z" fill={GOLD} />
        <rect x="84" y="62" width="32" height="8" rx="2" fill={GOLD} />
      </g>
      <path d="M70 92Q58 104 58 132Q58 172 100 172Q142 172 142 132Q142 104 130 92z" fill={fill} opacity=".95" />
      <rect x="88" y="66" width="24" height="28" fill={d} />
      <path d="M86 66 100 22l14 44z" fill={GOLD} />
      <rect x="83" y="62" width="34" height="8" rx="2" fill={GOLD} />
      <path d="M70 118q0-12 9-17" stroke="#fff" strokeOpacity=".5" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="80" y="122" width="40" height="26" rx="3" fill="none" stroke={GOLD} strokeWidth="1.4" />
      <path d="M90 135h20" stroke={GOLD} strokeWidth="1.4" />
    </g>
  ),
};

export default function ProductArt({ kind = 'mat', color = '#1f5a3d', className = '' }) {
  const uid = 'p' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const dark = shade(color, -38);
  const light = shade(color, 28);
  const draw = ART[kind] || ART.mat;
  return (
    <svg viewBox="0 0 200 200" className={`product-art ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <radialGradient id={`${uid}s`}>
          <stop offset="0" stopColor="#000" stopOpacity=".22" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="64" ry="8" fill={`url(#${uid}s)`} />
      {draw(`url(#${uid}a)`, color, dark)}
    </svg>
  );
}
