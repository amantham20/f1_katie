// ui.jsx — design tokens, theme, icons, shared primitives for PADDOCK

// ── Theme ────────────────────────────────────────────────────────────────
// Derives all visual tokens from the active tweaks (style / accent / font).
function makeTheme(t) {
  const accent = t.accent || '#FF3B30';
  const style = t.style || 'crisp';
  const display = t.displayFont || "'Saira Condensed'";
  const base = {
    accent,
    brand: t.brand || 'PADDOCK',
    onAccent: '#fff',
    ink: '#F4F6FA',
    body: '#C2C8D2',
    muted: '#878E9B',
    faint: '#5B626F',
    dark: true,
    display,
    sans: "'Hanken Grotesk', system-ui, sans-serif",
    mono: "'IBM Plex Mono', ui-monospace, monospace",
  };
  const styles = {
    crisp: {
      page: '#0B0D12', surface: '#15181F',
      radius: 20, chip: 999,
      card: '0 0 0 0.5px rgba(255,255,255,0.05), 0 1px 0 rgba(255,255,255,0.05) inset, 0 14px 32px rgba(0,0,0,0.5)',
      border: 'none',
      hairline: 'rgba(255,255,255,0.08)',
      kickerMono: true, headlineUpper: false, kickerWeight: 600,
      panel: '#1E222B', glass: 'rgba(20,23,30,0.66)',
    },
    editorial: {
      page: '#08090C', surface: '#0F1115',
      radius: 4, chip: 4,
      card: 'none',
      border: '1px solid rgba(255,255,255,0.13)',
      hairline: 'rgba(255,255,255,0.14)',
      kickerMono: true, headlineUpper: false, kickerWeight: 700,
      panel: '#15181E', glass: 'rgba(10,11,15,0.74)',
    },
    telemetry: {
      page: '#0C0E12', surface: '#13161C',
      radius: 6, chip: 4,
      card: '0 0 0 1px rgba(255,255,255,0.07), 0 8px 24px rgba(0,0,0,0.45)',
      border: '1px solid rgba(255,255,255,0.10)',
      hairline: 'rgba(255,255,255,0.10)',
      kickerMono: true, headlineUpper: true, kickerWeight: 600,
      panel: '#1A1E26', glass: 'rgba(16,19,25,0.7)',
    },
  };
  return { ...base, ...styles[style], style };
}

const ThemeCtx = React.createContext(makeTheme({}));
const useTheme = () => React.useContext(ThemeCtx);

// lighten a hex color toward white by t (0..1) — keeps tinted text legible on dark
function lightenHex(hex, t) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  r = Math.round(r + (255 - r) * t); g = Math.round(g + (255 - g) * t); b = Math.round(b + (255 - b) * t);
  return `rgb(${r},${g},${b})`;
}
// resolve generated artwork path for a content id
const img = (kind, id) => `img/${kind}-${id}.png`;

// hex (#rrggbb) + alpha (0..1) -> rgba() string
function hexA(hex, a) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
// night-race glow: layered box-shadow that mimics track lights under the dark
function glow(hex, blur = 22, spread = 0) {
  return `0 0 ${blur}px ${spread}px ${hexA(hex, 0.45)}, 0 0 ${blur * 2}px ${hexA(hex, 0.22)}`;
}

// ── Icons (geometric, stroke-based) ──────────────────────────────────────
function Icon({ name, size = 22, color = 'currentColor', stroke = 2, fill = 'none', style }) {
  const p = { fill: 'none', stroke: color, strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    news: <><rect x="3.5" y="4.5" width="17" height="15" rx="2" {...p}/><line x1="7" y1="9" x2="13" y2="9" {...p}/><line x1="7" y1="12.5" x2="17" y2="12.5" {...p}/><line x1="7" y1="16" x2="17" y2="16" {...p}/></>,
    kitchen: <><path d="M7 3v7a3 3 0 0 0 6 0V3" {...p}/><line x1="10" y1="10" x2="10" y2="21" {...p}/><path d="M17 3c-1.5 0-2.5 2-2.5 5s1 4 2.5 4v9" {...p}/></>,
    passport: <><rect x="5" y="3" width="14" height="18" rx="2" {...p}/><circle cx="12" cy="10" r="3" {...p}/><line x1="9" y1="16.5" x2="15" y2="16.5" {...p}/></>,
    play: <><circle cx="12" cy="12" r="8.5" {...p}/><path d="M10 8.5l5 3.5-5 3.5z" fill={color} stroke="none"/></>,
    flag: <><line x1="6" y1="3" x2="6" y2="21" {...p}/><path d="M6 4h11l-2 3 2 3H6" {...p}/></>,
    clock: <><circle cx="12" cy="12" r="8.5" {...p}/><path d="M12 7.5V12l3 2" {...p}/></>,
    bookmark: <path d="M7 4h10v16l-5-3.5L7 20z" {...p} fill={fill}/>,
    chevron: <path d="M9 5l7 7-7 7" {...p}/>,
    back: <path d="M15 5l-7 7 7 7" {...p}/>,
    check: <path d="M5 12.5l4.5 4.5L19 7" {...p}/>,
    plus: <><line x1="12" y1="6" x2="12" y2="18" {...p}/><line x1="6" y1="12" x2="18" y2="12" {...p}/></>,
    search: <><circle cx="11" cy="11" r="6.5" {...p}/><line x1="16" y1="16" x2="20.5" y2="20.5" {...p}/></>,
    trophy: <><path d="M8 4h8v4a4 4 0 0 1-8 0z" {...p}/><path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3" {...p}/><line x1="12" y1="12" x2="12" y2="16" {...p}/><line x1="8.5" y1="20" x2="15.5" y2="20" {...p}/><line x1="10" y1="20" x2="10" y2="16.5" {...p}/><line x1="14" y1="20" x2="14" y2="16.5" {...p}/></>,
    location: <><path d="M12 21c4-4.5 6-8 6-11a6 6 0 0 0-12 0c0 3 2 6.5 6 11z" {...p}/><circle cx="12" cy="10" r="2.3" {...p}/></>,
    calendar: <><rect x="4" y="5.5" width="16" height="15" rx="2" {...p}/><line x1="4" y1="10" x2="20" y2="10" {...p}/><line x1="8.5" y1="3.5" x2="8.5" y2="7" {...p}/><line x1="15.5" y1="3.5" x2="15.5" y2="7" {...p}/></>,
    share: <><circle cx="6" cy="12" r="2.5" {...p}/><circle cx="17" cy="6" r="2.5" {...p}/><circle cx="17" cy="18" r="2.5" {...p}/><line x1="8.2" y1="10.8" x2="14.8" y2="7.2" {...p}/><line x1="8.2" y1="13.2" x2="14.8" y2="16.8" {...p}/></>,
    sparkle: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" {...p} fill={fill}/>,
    grid: <><rect x="4" y="4" width="7" height="7" rx="1.4" {...p}/><rect x="13" y="4" width="7" height="7" rx="1.4" {...p}/><rect x="4" y="13" width="7" height="7" rx="1.4" {...p}/><rect x="13" y="13" width="7" height="7" rx="1.4" {...p}/></>,
    list: <><line x1="8" y1="7" x2="20" y2="7" {...p}/><line x1="8" y1="12" x2="20" y2="12" {...p}/><line x1="8" y1="17" x2="20" y2="17" {...p}/><circle cx="4.5" cy="7" r="1" fill={color} stroke="none"/><circle cx="4.5" cy="12" r="1" fill={color} stroke="none"/><circle cx="4.5" cy="17" r="1" fill={color} stroke="none"/></>,
    target: <><circle cx="12" cy="12" r="8.5" {...p}/><circle cx="12" cy="12" r="4.5" {...p}/><circle cx="12" cy="12" r="1" fill={color} stroke="none"/></>,
    timer: <><circle cx="12" cy="13" r="7.5" {...p}/><line x1="12" y1="13" x2="12" y2="9" {...p}/><line x1="9.5" y1="3" x2="14.5" y2="3" {...p}/></>,
    arrow: <><line x1="5" y1="12" x2="19" y2="12" {...p}/><path d="M13 6l6 6-6 6" {...p}/></>,
    user: <><circle cx="12" cy="8.5" r="4" {...p}/><path d="M4.5 20c0-3.6 3.4-6 7.5-6s7.5 2.4 7.5 6" {...p}/></>,
    users: <><circle cx="9" cy="8.5" r="3.4" {...p}/><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5" {...p}/><path d="M16 6.2a3.4 3.4 0 0 1 0 6.6M17.5 19c0-2.4-1-4-2.6-4.6" {...p}/></>,
    heart: <path d="M12 20s-7-4.4-9.2-9C1.3 8 3 4.6 6.3 4.6c2 0 3.2 1.2 3.7 2.4.5-1.2 1.7-2.4 3.7-2.4 3.3 0 5 3.4 3.5 6.4C19 15.6 12 20 12 20z" {...p} fill={fill}/>,
    comment: <path d="M4.5 5.5h15v10h-9l-4 3.5v-3.5h-2z" {...p} fill={fill}/>,
    camera: <><path d="M3.5 8h3l1.5-2.2h6L15.5 8h3a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5v-8A1.5 1.5 0 0 1 5.5 8" {...p}/><circle cx="12" cy="13" r="3.4" {...p}/></>,
    image: <><rect x="3.5" y="5" width="17" height="14" rx="2" {...p}/><circle cx="8.5" cy="10" r="1.7" {...p}/><path d="M4 17l4.5-4 3 2.5 3.5-3.5 4.5 4.5" {...p}/></>,
    map: <><path d="M9 4.5L4 6.5v13l5-2 6 2 5-2v-13l-5 2-6-2z" {...p}/><line x1="9" y1="4.5" x2="9" y2="17" {...p}/><line x1="15" y1="6.5" x2="15" y2="19" {...p}/></>,
    wheel: <><circle cx="12" cy="12" r="8.5" {...p}/><circle cx="12" cy="12" r="3.4" {...p}/><line x1="12" y1="3.5" x2="12" y2="8.6" {...p}/><line x1="12" y1="15.4" x2="12" y2="20.5" {...p}/><line x1="3.5" y1="12" x2="8.6" y2="12" {...p}/><line x1="15.4" y1="12" x2="20.5" y2="12" {...p}/></>,
    wrench: <path d="M14.5 6.5a3.8 3.8 0 0 0 4.8 4.8L21 13l-7.5 7.5a2.1 2.1 0 0 1-3-3L18 10l-3.5-3.5z" {...p}/>,
    car: <><path d="M3 14l1.8-4.5A2 2 0 0 1 6.7 8h8.6a2 2 0 0 1 1.9 1.3L19 14M3 14h18v3.5h-2.5M3 14v3.5h2.5M5.5 17.5h13" {...p}/><circle cx="7.5" cy="17.5" r="1.6" {...p}/><circle cx="16.5" cy="17.5" r="1.6" {...p}/></>,
    bolt: <path d="M13 3L5 13h5l-1 8 8-10h-5l1-8z" {...p} fill={fill}/>,
    star: <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" {...p} fill={fill}/>,
    medal: <><circle cx="12" cy="14" r="5.5" {...p}/><path d="M8.5 9L6 3.5h4L12 7l2-3.5h4L15.5 9" {...p}/><path d="M12 11.5l1 2 2.2.2-1.6 1.5.5 2.1-2.1-1.1-2.1 1.1.5-2.1L8.3 13.7l2.2-.2z" {...p} fill={fill}/></>,
    fire: <path d="M12 3c1 3-1.5 4.5-1.5 7 0 1-.7 1.8-1.7 1.8-1.2 0-1.8-1-1.8-1.8C5 12 5 14 5 15a7 7 0 0 0 14 0c0-3.5-2.5-5.5-3.5-8-.8 1.5-2 1.8-2.8 1-1-.9 0-3-0.7-5z" {...p} fill={fill}/>,
    poll: <><line x1="6" y1="20" x2="6" y2="12" {...p}/><line x1="12" y1="20" x2="12" y2="5" {...p}/><line x1="18" y1="20" x2="18" y2="9" {...p}/></>,
    cloud: <><path d="M7 18a4 4 0 0 1-.5-8A5 5 0 0 1 16 9.5a3.5 3.5 0 0 1 .5 8.5z" {...p}/></>,
    sun: <><circle cx="12" cy="12" r="4" {...p}/><line x1="12" y1="2.5" x2="12" y2="5" {...p}/><line x1="12" y1="19" x2="12" y2="21.5" {...p}/><line x1="4.2" y1="4.2" x2="6" y2="6" {...p}/><line x1="18" y1="18" x2="19.8" y2="19.8" {...p}/><line x1="2.5" y1="12" x2="5" y2="12" {...p}/><line x1="19" y1="12" x2="21.5" y2="12" {...p}/><line x1="4.2" y1="19.8" x2="6" y2="18" {...p}/><line x1="18" y1="6" x2="19.8" y2="4.2" {...p}/></>,
    upload: <><path d="M12 16V4.5M7.5 9L12 4.5 16.5 9" {...p}/><path d="M5 16v2.5a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5V16" {...p}/></>,
    edit: <><path d="M5 19l-1 1 1-4L16 5l3 3L8 19z" {...p}/><line x1="14" y1="7" x2="17" y2="10" {...p}/></>,
    palette: <><path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.4 0 2-1 2-2 0-1.3-1-1.6-1-2.6 0-.8.7-1.4 1.5-1.4H17a3.5 3.5 0 0 0 3.5-3.7C20.2 6.4 16.5 3.5 12 3.5z" {...p}/><circle cx="8" cy="11" r="1" fill={color} stroke="none"/><circle cx="12" cy="8" r="1" fill={color} stroke="none"/><circle cx="16" cy="10.5" r="1" fill={color} stroke="none"/></>,
    blocks: <><rect x="4" y="4" width="7" height="7" rx="1.4" {...p}/><circle cx="6.2" cy="3.4" r="0.9" {...p}/><circle cx="8.8" cy="3.4" r="0.9" {...p}/><rect x="13" y="13" width="7" height="7" rx="1.4" {...p}/><rect x="4" y="13" width="7" height="7" rx="1.4" {...p}/></>,
    book: <><path d="M5 4.5h9a3 3 0 0 1 3 3V20a2.5 2.5 0 0 0-2.5-2.5H5z" {...p}/><line x1="5" y1="4.5" x2="5" y2="17.5" {...p}/></>,
    poll2: <><rect x="4" y="4" width="16" height="16" rx="2" {...p}/><line x1="8" y1="9" x2="16" y2="9" {...p}/><line x1="8" y1="13" x2="13" y2="13" {...p}/></>,
    eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" {...p}/><circle cx="12" cy="12" r="2.8" {...p}/></>,
    ticket: <><path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5v2a2 2 0 0 0 0 5v2a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5v-2a2 2 0 0 0 0-5z" {...p}/><line x1="13" y1="6" x2="13" y2="18" strokeDasharray="2 2.4" {...p}/></>,
    checkFlag: <><rect x="4.5" y="4.5" width="15" height="11" rx="1" {...p}/><line x1="6" y1="16" x2="6" y2="21" {...p}/><path d="M4.5 7.5h3.7v2.7H4.5zM12 7.5h3.7v2.7H12zM8.2 10.2h3.8v2.7H8.2zM15.7 10.2h3.8v2.7" fill={color} stroke="none" opacity="0.85"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={style} aria-hidden="true">
      {paths[name] || null}
    </svg>
  );
}

// ── Placeholder / real image (drops in generated F1 artwork) ───────────
function PlaceholderImg({ label, tone = '#16181C', height, ratio, big = false, noCaption = false, src, children, style = {} }) {
  const th = useTheme();
  const wrap = ratio
    ? { width: '100%', aspectRatio: ratio }
    : { width: '100%', height: height || 180 };
  return (
    <div style={{
      ...wrap, position: 'relative', overflow: 'hidden',
      background: src ? '#0A0B0F' : tone, borderRadius: 'inherit',
      ...style,
    }}>
      {src ? (
        <img src={src} alt={label || ''} loading="lazy" style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block',
        }} />
      ) : (
        <>
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.10) 0 1px, transparent 1px 11px)',
          }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(120% 120% at 80% 0%, rgba(255,255,255,0.14), transparent 55%)',
          }} />
        </>
      )}
      {!noCaption && !src && (
      <div style={{
        position: 'absolute', left: 12, bottom: 11, right: 12,
        display: 'flex', alignItems: 'center', gap: 7,
        fontFamily: th.mono, fontSize: 10.5, letterSpacing: '0.04em',
        color: 'rgba(255,255,255,0.92)', textTransform: 'uppercase',
      }}>
        <span style={{
          width: 6, height: 6, borderRadius: big ? 0 : 1, background: 'rgba(255,255,255,0.9)',
          flexShrink: 0,
        }} />
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{label}</span>
      </div>
      )}
      {children}
    </div>
  );
}

// ── Kicker / category label ───────────────────────────────────────────────
function Kicker({ children, tone, style = {} }) {
  const th = useTheme();
  return (
    <span style={{
      fontFamily: th.kickerMono ? th.mono : th.sans,
      fontWeight: th.kickerWeight, fontSize: 10.5, letterSpacing: '0.08em',
      textTransform: 'uppercase', color: tone || th.accent,
      display: 'inline-flex', alignItems: 'center', gap: 6, ...style,
    }}>
      {tone !== 'none' && <span style={{ width: 14, height: 2.5, background: tone || th.accent, display: 'inline-block', borderRadius: 2 }} />}
      {children}
    </span>
  );
}

// ── Pill / chip ───────────────────────────────────────────────────────────
function Chip({ children, tone, solid = false, style = {} }) {
  const th = useTheme();
  return (
    <span style={{
      fontFamily: th.mono, fontSize: 10.5, fontWeight: 500, letterSpacing: '0.04em',
      textTransform: 'uppercase', padding: '4px 9px', borderRadius: th.chip,
      lineHeight: 1, whiteSpace: 'nowrap',
      background: solid ? (tone || th.accent) : (th.style === 'telemetry' ? th.panel : 'rgba(255,255,255,0.07)'),
      color: solid ? '#fff' : (tone ? lightenHex(tone, 0.18) : th.body),
      border: th.style === 'editorial' ? `1px solid ${th.hairline}` : 'none',
      ...style,
    }}>{children}</span>
  );
}

// ── Display heading ───────────────────────────────────────────────────────
function H({ children, size = 26, lh = 1.02, weight = 700, style = {} }) {
  const th = useTheme();
  return (
    <div style={{
      fontFamily: th.display, fontWeight: weight, fontSize: size, lineHeight: lh,
      letterSpacing: '-0.01em', color: th.ink,
      textTransform: th.headlineUpper ? 'uppercase' : 'none',
      textWrap: 'pretty', ...style,
    }}>{children}</div>
  );
}

// ── Card surface ──────────────────────────────────────────────────────────
function Card({ children, onClick, pad = 0, style = {} }) {
  const th = useTheme();
  return (
    <div onClick={onClick} style={{
      background: th.surface, borderRadius: th.radius, boxShadow: th.card,
      border: th.border, overflow: 'hidden', padding: pad,
      cursor: onClick ? 'pointer' : 'default', position: 'relative',
      ...style,
    }}>{children}</div>
  );
}

// ── In-app segmented control ──────────────────────────────────────────────
function SegTabs({ tabs, active, onChange }) {
  const th = useTheme();
  return (
    <div style={{
      display: 'flex', gap: 2, padding: 3, background: th.panel,
      borderRadius: th.style === 'crisp' ? 12 : th.chip, position: 'relative',
    }}>
      {tabs.map((tb) => {
        const on = tb.id === active;
        return (
          <button key={tb.id} onClick={() => onChange(tb.id)} style={{
            flex: 1, border: 'none', cursor: 'pointer',
            background: on ? th.surface : 'transparent',
            color: on ? th.ink : th.muted,
            boxShadow: on ? '0 1px 2px rgba(20,24,28,0.12)' : 'none',
            borderRadius: th.style === 'crisp' ? 10 : Math.max(2, th.chip - 2),
            padding: '8px 6px', fontFamily: th.sans, fontWeight: 600, fontSize: 12.5,
            letterSpacing: '0.01em', transition: 'all .18s',
          }}>{tb.label}</button>
        );
      })}
    </div>
  );
}

// ── Big screen header (kicker + title) ────────────────────────────────────
function ScreenHeader({ kicker, title, accent, right }) {
  const th = useTheme();
  return (
    <div style={{ padding: '6px 20px 14px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
      <div>
        <Kicker tone={accent || th.accent}>{kicker}</Kicker>
        <H size={38} weight={700} style={{ marginTop: 7, textTransform: 'uppercase', letterSpacing: '-0.015em' }}>{title}</H>
      </div>
      {right}
    </div>
  );
}

// ── Bottom tab bar (liquid-glass) ─────────────────────────────────────────
function TabBar({ active, onChange }) {
  const th = useTheme();
  const items = [
    { id: 'feed', label: 'Feed', icon: 'users' },
    { id: 'news', label: 'News', icon: 'news' },
    { id: 'race', label: 'Race', icon: 'flag' },
    { id: 'kitchen', label: 'Kitchen', icon: 'kitchen' },
    { id: 'you', label: 'You', icon: 'user' },
  ];
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 40,
      paddingBottom: 26, paddingTop: 8,
      background: 'linear-gradient(to top, ' + th.page + ' 62%, ' + th.page + 'dd 80%, transparent)',
    }}>
      <div style={{
        margin: '0 16px', height: 60, borderRadius: 22,
        display: 'flex', alignItems: 'stretch',
        background: th.glass || 'rgba(20,23,30,0.66)',
        backdropFilter: 'blur(20px) saturate(180%)', WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        border: '0.5px solid rgba(255,255,255,0.12)',
        boxShadow: '0 1px 0 rgba(255,255,255,0.08) inset, 0 10px 30px rgba(0,0,0,0.5)',
      }}>
        {items.map((it) => {
          const on = it.id === active;
          return (
            <button key={it.id} onClick={() => onChange(it.id)} style={{
              flex: 1, border: 'none', background: 'transparent', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3,
            }}>
              <div style={{ position: 'relative' }}>
                <Icon name={it.icon} size={23} color={on ? th.accent : '#7A828E'} stroke={on ? 2.3 : 2} />
              </div>
              <span style={{
                fontFamily: th.mono, fontSize: 9, fontWeight: 500, letterSpacing: '0.06em',
                textTransform: 'uppercase', color: on ? th.ink : '#7A828E',
              }}>{it.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── Sticky in-screen top bar (brand / back) ───────────────────────────────
function TopBar({ brand, onBack, right, accent }) {
  const th = useTheme();
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 30, paddingTop: 56,
      background: 'linear-gradient(to bottom, ' + th.page + ' 72%, ' + th.page + 'cc 90%, transparent)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px 10px', minHeight: 34 }}>
        {onBack ? (
          <button onClick={onBack} style={{
            display: 'flex', alignItems: 'center', gap: 4, border: 'none', background: 'transparent',
            cursor: 'pointer', color: th.ink, fontFamily: th.sans, fontWeight: 600, fontSize: 15, padding: 0,
            marginLeft: -4,
          }}>
            <Icon name="back" size={20} color={th.accent} stroke={2.4} /> Back
          </button>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{
              fontFamily: th.display, fontWeight: 700, fontSize: 21, letterSpacing: '0.02em',
              color: th.ink, textTransform: 'uppercase',
            }}>{brand || th.brand}</span>
            <span style={{ width: 7, height: 7, background: accent || th.accent, borderRadius: th.style === 'crisp' ? 999 : 1 }} />
          </div>
        )}
        {right}
      </div>
    </div>
  );
}

// progress bar
function Bar({ pct, tone, h = 7 }) {
  const th = useTheme();
  return (
    <div style={{ width: '100%', height: h, background: th.panel, borderRadius: 999, overflow: 'hidden' }}>
      <div style={{ width: Math.max(0, Math.min(100, pct)) + '%', height: '100%', background: tone || th.accent, borderRadius: 999, transition: 'width .5s cubic-bezier(.3,.7,.4,1)' }} />
    </div>
  );
}

Object.assign(window, { makeTheme, ThemeCtx, useTheme, lightenHex, hexA, glow, img, Icon, PlaceholderImg, Kicker, Chip, H, Card, SegTabs, ScreenHeader, TabBar, TopBar, Bar });
