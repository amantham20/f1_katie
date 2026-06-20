// screen-passport.jsx — Fan passport: collect stamps, earn tiers

function PassportScreen({ onBack }) {
  const th = useTheme();
  // local interactive state cloned from data
  const [groups, setGroups] = React.useState(() =>
    window.PASSPORT.groups.map(g => ({ ...g, stamps: g.stamps.map(s => ({ ...s })) }))
  );
  const [justEarned, setJustEarned] = React.useState(null);

  const all = groups.flatMap(g => g.stamps);
  const earned = all.filter(s => s.earned).length;
  const total = all.length;
  const pct = Math.round((earned / total) * 100);
  const tiers = window.PASSPORT.tiers;
  const tierIdx = Math.min(tiers.length - 1, Math.floor((earned / total) * tiers.length));
  const tier = tiers[tierIdx];
  const nextTierAt = Math.ceil(((tierIdx + 1) / tiers.length) * total);

  function collect(gid, sid) {
    setGroups(prev => prev.map(g => g.id !== gid ? g : {
      ...g, stamps: g.stamps.map(s => s.id === sid ? { ...s, earned: true, when: s.when || 'Just now', _new: true } : s)
    }));
    setJustEarned(sid);
    setTimeout(() => setJustEarned(null), 900);
  }

  return (
    <div style={{ minHeight: '100%', background: 'transparent' }}>
      <TopBar onBack={onBack} right={<span style={{ fontFamily: th.mono, fontSize: 11, color: th.muted, letterSpacing: '0.04em' }}>ID · 0079</span>} />
      <ScreenHeader kicker="Member since 2024" title="Passport" />

      {/* hero passport card */}
      <div style={{ padding: '0 20px 18px' }}>
        <div style={{
          borderRadius: th.style === 'crisp' ? 22 : th.radius, overflow: 'hidden', position: 'relative',
          background: 'linear-gradient(135deg, #1A1C20 0%, #25282E 100%)',
          boxShadow: '0 12px 36px rgba(20,24,28,0.28)',
        }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 13px)' }} />
          <div style={{ position: 'absolute', top: -30, right: -20, width: 150, height: 150, borderRadius: 999, background: th.accent, opacity: 0.16, filter: 'blur(8px)' }} />
          <div style={{ position: 'relative', padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontFamily: th.mono, fontSize: 9.5, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Fan Passport</div>
                <div style={{ fontFamily: th.display, fontSize: 30, fontWeight: 700, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.01em', marginTop: 2 }}>{tier}</div>
              </div>
              <div style={{ width: 44, height: 44, borderRadius: 999, background: th.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon name="trophy" size={24} color="#fff" stroke={2} />
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 18 }}>
              <span style={{ fontFamily: th.display, fontSize: 44, fontWeight: 700, color: '#fff', lineHeight: 0.9 }}>{earned}</span>
              <span style={{ fontFamily: th.mono, fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>/ {total} stamps</span>
            </div>
            <div style={{ marginTop: 12 }}>
              <div style={{ height: 7, background: 'rgba(255,255,255,0.14)', borderRadius: 999, overflow: 'hidden' }}>
                <div style={{ width: pct + '%', height: '100%', background: th.accent, borderRadius: 999, transition: 'width .5s cubic-bezier(.3,.7,.4,1)' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontFamily: th.mono, fontSize: 10, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                <span>{tier}</span>
                <span>{Math.max(0, nextTierAt - earned)} to {tiers[Math.min(tiers.length - 1, tierIdx + 1)]}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 20px 130px', display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ fontFamily: th.sans, fontSize: 13, color: th.muted, lineHeight: 1.4, marginTop: -4 }}>
          Tap a faded stamp to collect it when you’re there — at a race, when you meet a driver, or at a fan event.
        </div>
        {groups.map(g => {
          const got = g.stamps.filter(s => s.earned).length;
          return (
            <div key={g.id}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <div>
                  <Kicker tone={g.tone}>{g.label}</Kicker>
                  <div style={{ fontFamily: th.sans, fontSize: 12.5, color: th.muted, marginTop: 4 }}>{g.sub}</div>
                </div>
                <span style={{ fontFamily: th.mono, fontSize: 11, color: th.ink, fontWeight: 500 }}>{got}/{g.stamps.length}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 11 }}>
                {g.stamps.map(s => (
                  <Stamp key={s.id} s={s} tone={g.tone} pulsing={justEarned === s.id}
                    onCollect={() => !s.earned && collect(g.id, s.id)} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Stamp({ s, tone, onCollect, pulsing }) {
  const th = useTheme();
  const earned = s.earned;
  return (
    <button onClick={onCollect} disabled={earned} style={{
      border: 'none', background: 'transparent', cursor: earned ? 'default' : 'pointer', padding: 0,
      aspectRatio: '1/1', position: 'relative',
    }}>
      <div style={{
        position: 'absolute', inset: 0, borderRadius: th.style === 'crisp' ? 16 : th.chip,
        border: earned ? '2px solid ' + tone : '2px dashed ' + th.hairline,
        background: earned ? tone + '14' : th.surface,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 5,
        transform: pulsing ? 'scale(1.06)' : 'scale(1)',
        transition: 'transform .35s cubic-bezier(.3,1.4,.5,1)',
        opacity: earned ? 1 : 0.85,
      }}>
        {/* circular stamp mark */}
        <div style={{
          width: 38, height: 38, borderRadius: 999,
          border: '1.5px solid ' + (earned ? tone : th.faint),
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
        }}>
          {earned ? (
            <span style={{ fontFamily: th.display, fontWeight: 700, fontSize: 14, color: tone, textTransform: 'uppercase' }}>{s.meta}</span>
          ) : (
            <Icon name="plus" size={18} color={th.faint} stroke={2.2} />
          )}
        </div>
        <span style={{ fontFamily: th.sans, fontWeight: 600, fontSize: 11.5, color: earned ? th.ink : th.faint, textAlign: 'center', lineHeight: 1.05, padding: '0 4px' }}>{s.name}</span>
        {earned && <span style={{ fontFamily: th.mono, fontSize: 8, color: tone, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{s.when}</span>}
      </div>
      {pulsing && (
        <div style={{ position: 'absolute', inset: -2, borderRadius: 18, border: '2px solid ' + tone, animation: 'stampPing .8s ease-out' }} />
      )}
    </button>
  );
}

Object.assign(window, { PassportScreen });
