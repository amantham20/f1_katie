// ui2.jsx — shared social/community primitives for the expanded PADDOCK

const DR = (id) => window.DRIVERS.find(d => d.id === id) || {};
const TM = (id) => window.TEAMS[id] || {};
const driverTeam = (id) => TM(DR(id).team);

// ── Avatar (circular, team-tinted ring, image or helmet fallback) ──────────
function Avatar({ src, name = '', size = 40, tone, ring = false, glowing = false }) {
  const th = useTheme();
  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('');
  return (
    <div style={{
      width: size, height: size, borderRadius: 999, flexShrink: 0, position: 'relative',
      background: src ? '#1A1D24' : (tone || th.accent),
      display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
      border: ring ? `2px solid ${tone || th.accent}` : '1px solid rgba(255,255,255,0.12)',
      boxShadow: glowing ? glow(tone || th.accent, 14) : 'none',
    }}>
      {src
        ? <img src={src} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        : <span style={{ fontFamily: th.display, fontWeight: 700, fontSize: size * 0.38, color: '#fff' }}>{initials}</span>}
    </div>
  );
}

// ── Like / comment engagement bar (interactive) ────────────────────────────
function EngageBar({ likes = 0, comments = 0, tone }) {
  const th = useTheme();
  const [liked, setLiked] = React.useState(false);
  const c = tone || th.accent;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 12 }}>
      <button onClick={(e) => { e.stopPropagation(); setLiked(v => !v); }} style={{
        display: 'flex', alignItems: 'center', gap: 7, border: 'none', background: 'transparent',
        cursor: 'pointer', padding: 0, color: liked ? c : th.muted,
        transition: 'color .15s, transform .15s', transform: liked ? 'scale(1.04)' : 'scale(1)',
      }}>
        <Icon name="heart" size={19} color={liked ? c : th.muted} fill={liked ? c : 'none'} stroke={2} />
        <span style={{ fontFamily: th.mono, fontSize: 12.5, fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{(likes + (liked ? 1 : 0)).toLocaleString()}</span>
      </button>
      <button onClick={(e) => e.stopPropagation()} style={{
        display: 'flex', alignItems: 'center', gap: 7, border: 'none', background: 'transparent',
        cursor: 'pointer', padding: 0, color: th.muted,
      }}>
        <Icon name="comment" size={18} color={th.muted} stroke={2} />
        <span style={{ fontFamily: th.mono, fontSize: 12.5, fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{comments}</span>
      </button>
      <div style={{ flex: 1 }} />
      <button onClick={(e) => e.stopPropagation()} style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: 0, color: th.muted }}>
        <Icon name="share" size={16} color={th.muted} stroke={2} />
      </button>
    </div>
  );
}

// ── Votable poll ────────────────────────────────────────────────────────────
function PollWidget({ poll, tone, compact = false }) {
  const th = useTheme();
  const c = tone || th.accent;
  const [voted, setVoted] = React.useState(null);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {!compact && <div style={{ fontFamily: th.sans, fontWeight: 600, fontSize: 14.5, color: th.ink, lineHeight: 1.25 }}>{poll.q}</div>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginTop: compact ? 0 : 4 }}>
        {poll.options.map((o, i) => {
          const on = voted === i;
          const show = voted !== null;
          return (
            <button key={i} onClick={() => setVoted(i)} style={{
              position: 'relative', border: `1px solid ${on ? c : th.hairline}`, background: th.panel,
              borderRadius: th.style === 'crisp' ? 10 : th.chip, padding: '10px 12px', cursor: 'pointer',
              overflow: 'hidden', textAlign: 'left', transition: 'border-color .15s',
            }}>
              <div style={{
                position: 'absolute', inset: 0, width: show ? o.pct + '%' : '0%',
                background: hexA(c, on ? 0.32 : 0.16), transition: 'width .5s cubic-bezier(.3,.7,.4,1)',
              }} />
              <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: th.sans, fontWeight: 600, fontSize: 13.5, color: th.ink }}>{o.label}</span>
                {show && <span style={{ fontFamily: th.mono, fontSize: 12, fontWeight: 600, color: on ? lightenHex(c, 0.25) : th.muted }}>{o.pct}%</span>}
              </div>
            </button>
          );
        })}
      </div>
      <div style={{ fontFamily: th.mono, fontSize: 10, color: th.faint, letterSpacing: '0.04em', textTransform: 'uppercase', marginTop: 2 }}>
        {poll.votes.toLocaleString()} votes{voted !== null ? ' · you voted' : ' · tap to vote'}
      </div>
    </div>
  );
}

// ── Stat tile ───────────────────────────────────────────────────────────────
function StatTile({ value, label, tone, icon, glowing = false }) {
  const th = useTheme();
  const c = tone || th.accent;
  return (
    <div style={{
      flex: 1, background: th.panel, borderRadius: th.style === 'crisp' ? 14 : th.chip,
      padding: '13px 12px', border: '1px solid ' + th.hairline, position: 'relative', overflow: 'hidden',
      boxShadow: glowing ? glow(c, 16) : 'none',
    }}>
      {icon && <Icon name={icon} size={16} color={c} stroke={2} style={{ position: 'absolute', top: 11, right: 11, opacity: 0.9 }} />}
      <div style={{ fontFamily: th.display, fontWeight: 700, fontSize: 30, color: th.ink, lineHeight: 0.9, letterSpacing: '-0.01em' }}>{value}</div>
      <div style={{ fontFamily: th.mono, fontSize: 9.5, color: th.muted, letterSpacing: '0.06em', textTransform: 'uppercase', marginTop: 6 }}>{label}</div>
    </div>
  );
}

// ── Section divider label ───────────────────────────────────────────────────
function Sect({ children, right }) {
  const th = useTheme();
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 2 }}>
      <span style={{ fontFamily: th.display, fontWeight: 700, fontSize: 18, textTransform: 'uppercase', letterSpacing: '0.01em', color: th.ink }}>{children}</span>
      <span style={{ flex: 1, height: 1, background: th.hairline }} />
      {right}
    </div>
  );
}

// ── Leaderboard ─────────────────────────────────────────────────────────────
function Leaderboard({ rows, valueKey, valueSuffix = '', icon }) {
  const th = useTheme();
  return (
    <Card style={{ padding: '4px 16px' }}>
      {rows.map((r, i) => (
        <div key={r.rank} style={{
          display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0',
          borderTop: i ? '1px solid ' + th.hairline : 'none',
          margin: r.you ? '0 -16px' : 0, paddingLeft: r.you ? 16 : 0, paddingRight: r.you ? 16 : 0,
          background: r.you ? hexA(th.accent, 0.10) : 'transparent',
        }}>
          <span style={{ fontFamily: th.display, fontWeight: 700, fontSize: 19, color: r.rank <= 3 ? th.accent : th.faint, width: 22 }}>{r.rank}</span>
          <Avatar name={r.name} size={34} tone={th.accent} ring={r.you} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: th.sans, fontWeight: 600, fontSize: 14.5, color: th.ink }}>{r.name}{r.you && <span style={{ color: th.accent }}> · you</span>}</div>
            <div style={{ fontFamily: th.mono, fontSize: 10, color: th.faint }}>{r.handle}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {icon && <Icon name={icon} size={15} color={th.accent} fill={th.accent} stroke={2} />}
            <span style={{ fontFamily: th.display, fontWeight: 700, fontSize: 22, color: th.ink, fontVariantNumeric: 'tabular-nums' }}>{r[valueKey]}</span>
            <span style={{ fontFamily: th.mono, fontSize: 10, color: th.muted, textTransform: 'uppercase' }}>{valueSuffix}</span>
          </div>
        </div>
      ))}
    </Card>
  );
}

// ── Kind badge for feed posts ───────────────────────────────────────────────
const FEED_KIND = {
  photo:      { label: 'Photo',      icon: 'camera' },
  meme:       { label: 'Meme',       icon: 'sparkle' },
  prediction: { label: 'Prediction', icon: 'bolt' },
  diy:        { label: 'DIY',        icon: 'wrench' },
  discussion: { label: 'Discussion', icon: 'comment' },
};

Object.assign(window, { DR, TM, driverTeam, Avatar, EngageBar, PollWidget, StatTile, Sect, Leaderboard, FEED_KIND, iconBtn });

// shared round icon button
function iconBtn(th) {
  return {
    width: 36, height: 36, borderRadius: th.style === 'crisp' ? 999 : 8,
    border: '0.5px solid ' + th.hairline, background: th.surface, cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
  };
}
