import { useEffect, useId, useRef, useState } from 'react';

// Monotone cubic path (Fritsch–Carlson) — smooth but never overshoots below zero.
function smoothPath(pts) {
  if (pts.length < 2) return pts.length ? `M${pts[0][0]},${pts[0][1]}` : '';
  const n = pts.length;
  const dx = [], m = [], t = [];
  for (let i = 0; i < n - 1; i++) {
    dx[i] = pts[i + 1][0] - pts[i][0];
    m[i] = (pts[i + 1][1] - pts[i][1]) / dx[i];
  }
  t[0] = m[0];
  t[n - 1] = m[n - 2];
  for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : (3 * (dx[i - 1] + dx[i])) / ((2 * dx[i] + dx[i - 1]) / m[i - 1] + (dx[i] + 2 * dx[i - 1]) / m[i]);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i] / 3;
    d += ` C${pts[i][0] + h},${pts[i][1] + h * t[i]} ${pts[i + 1][0] - h},${pts[i + 1][1] - h * t[i + 1]} ${pts[i + 1][0]},${pts[i + 1][1]}`;
  }
  return d;
}

function niceMax(v) {
  if (v <= 0) return 1;
  const exp = 10 ** Math.floor(Math.log10(v));
  return [1, 2, 2.5, 5, 10].map((s) => s * exp).find((s) => s >= v);
}

function useWidth() {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, width];
}

export function AreaChart({ points, format, formatTick, formatDate, height = 240 }) {
  const [ref, width] = useWidth();
  const [hover, setHover] = useState(null);
  const gid = useId().replace(/:/g, '');
  const pad = { l: 40, r: 12, t: 14, b: 28 };
  const w = Math.max(0, width - pad.l - pad.r);
  const h = height - pad.t - pad.b;
  const max = niceMax(Math.max(...points.map((p) => p.value)) * 1.08);
  const x = (i) => pad.l + (points.length > 1 ? (i / (points.length - 1)) * w : w / 2);
  const y = (v) => pad.t + h - (v / max) * h;
  const coords = points.map((p, i) => [x(i), y(p.value)]);
  const line = smoothPath(coords);
  const ticks = [0, 0.2, 0.4, 0.6, 0.8, 1].map((f) => f * max);
  const labelEvery = Math.max(1, Math.ceil(points.length / Math.max(2, Math.floor(w / 62))));

  const onMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    const i = Math.round(((e.clientX - box.left - pad.l) / w) * (points.length - 1));
    setHover(Math.max(0, Math.min(points.length - 1, i)));
  };

  const hp = hover != null ? points[hover] : null;

  return (
    <div className="adm-area" ref={ref} style={{ height }}>
      {width > 0 && (
        <svg width={width} height={height} onPointerMove={onMove} onPointerLeave={() => setHover(null)} role="img" aria-label="Revenue over time">
          <defs>
            <linearGradient id={gid} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--gold)" stopOpacity="0.32" />
              <stop offset="1" stopColor="var(--gold)" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={pad.l} x2={pad.l + w} y1={y(t)} y2={y(t)} className="adm-grid" />
              <text x={pad.l - 10} y={y(t)} dy="0.32em" textAnchor="end" className="adm-tick">{formatTick(t)}</text>
            </g>
          ))}
          {points.map((p, i) =>
            i % labelEvery === 0 ? (
              <text key={p.date} x={x(i)} y={height - 8} textAnchor="middle" className="adm-tick">{formatDate(p.date)}</text>
            ) : null
          )}
          <path d={`${line} L${x(points.length - 1)},${y(0)} L${x(0)},${y(0)} Z`} fill={`url(#${gid})`} />
          <path d={line} fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinejoin="round" />
          {hp && (
            <g>
              <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={pad.t + h} className="adm-crosshair" />
              <circle cx={x(hover)} cy={y(hp.value)} r="5" fill="var(--gold)" stroke="#fff" strokeWidth="2" />
            </g>
          )}
        </svg>
      )}
      {hp && (
        <div className="adm-tip" style={{ left: Math.min(Math.max(x(hover), 60), width - 60), top: y(hp.value) - 12 }}>
          <strong>{format(hp.value)}</strong>
          <span>{formatDate(hp.date)}</span>
        </div>
      )}
    </div>
  );
}

export function Donut({ data, total, label, size = 168, stroke = 26 }) {
  const [active, setActive] = useState(null);
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const sum = data.reduce((s, d) => s + d.value, 0) || 1;
  const gap = data.filter((d) => d.value).length > 1 ? 2 : 0;
  let offset = 0;
  const shown = active != null ? data[active] : null;

  return (
    <div className="adm-donut" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${label}: ${data.map((d) => `${d.label} ${d.value}`).join(', ')}`}>
        <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
          {data.map((d, i) => {
            const len = (d.value / sum) * c;
            const seg = (
              <circle
                key={d.label}
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke={d.color}
                strokeWidth={active === i ? stroke + 4 : stroke}
                strokeDasharray={`${Math.max(0, len - gap)} ${c}`}
                strokeDashoffset={-offset}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
                style={{ transition: 'stroke-width .15s' }}
              />
            );
            offset += len;
            return seg;
          })}
        </g>
      </svg>
      <div className="adm-donut-center">
        <strong>{(shown ? shown.value : total).toLocaleString('en-IN')}</strong>
        <span>{shown ? shown.label : label}</span>
      </div>
    </div>
  );
}

export function Sparkline({ values, width = 120, height = 38 }) {
  const gid = useId().replace(/:/g, '');
  if (!values?.length) return null;
  const max = Math.max(...values, 1);
  const pts = values.map((v, i) => [(i / Math.max(1, values.length - 1)) * width, height - 2 - (v / max) * (height - 6)]);
  const line = smoothPath(pts);
  return (
    <svg className="adm-spark" width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--gold)" stopOpacity="0.35" />
          <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L${width},${height} L0,${height} Z`} fill={`url(#${gid})`} />
      <path d={line} fill="none" stroke="var(--gold)" strokeWidth="1.8" />
    </svg>
  );
}
