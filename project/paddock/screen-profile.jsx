// screen-profile.jsx — "You": editable profile, rank, favourites, badges, prediction stats, hub links

// ── Editable profile photo (file upload, persists in localStorage) ──────────
function EditableAvatar({ size = 96, tone }) {
  const th = useTheme();
  const [src, setSrc] = React.useState(() => {
    try { return localStorage.getItem('pk_avatar') || window.PROFILE.avatar; } catch (e) { return window.PROFILE.avatar; }
  });
  const inputRef = React.useRef(null);
  const onPick = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => { setSrc(reader.result); try { localStorage.setItem('pk_avatar', reader.result); } catch (e2) {} };
    reader.readAsDataURL(file);
  };
  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <div style={{
        width: size, height: size, borderRadius: 999, overflow: 'hidden',
        border: '2px solid ' + (tone || th.accent), boxShadow: glow(tone || th.accent, 18),
      }}>
        <img src={src} alt="You" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <button onClick={() => inputRef.current && inputRef.current.click()} style={{
        position: 'absolute', right: -2, bottom: -2, width: 32, height: 32, borderRadius: 999,
        border: '2px solid ' + th.page, background: th.accent, cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: glow(th.accent, 12),
      }}>
        <Icon name="edit" size={15} color="#fff" stroke={2.2} />
      </button>
      <input ref={inputRef} type="file" accept="image/*" onChange={onPick} style={{ display: 'none' }} />
    </div>
  );
}

function ProfileScreen({ onOpenSub }) {
  const th = useTheme();
  const p = window.PROFILE;
  const drv = DR(p.favDriver); const drvTeam = TM(drv.team);
  const team = TM(p.favTeam);

  // rank from points
  const ranks = window.RANKS;
  let ri = 0;
  ranks.forEach((r, i) => { if (p.points >= r.at) ri = i; });
  const cur = ranks[ri];
  const next = ranks[Math.min(ranks.length - 1, ri + 1)];
  const span = next.at - cur.at || 1;
  const within = Math.min(100, Math.round((p.points - cur.at) / span * 100));
  const isMax = ri === ranks.length - 1;

  const accuracy = Math.round(p.predictions.correct / p.predictions.made * 100);

  const hubs = [
    { id: 'passport',   label: 'Passport',   icon: 'passport', tone: '#E8341C', sub: 'Stamps & tiers' },
    { id: 'scrapbook',  label: 'Scrapbook',  icon: 'book',     tone: '#1F54FF', sub: 'Your season' },
    { id: 'bingo',      label: 'Bingo',      icon: 'checkFlag',tone: '#C99700', sub: 'Race weekend' },
    { id: 'bucket',     label: 'Bucket List',icon: 'flag',     tone: '#058C4F', sub: 'Lifetime goals' },
    { id: 'challenges', label: 'Challenges', icon: 'target',   tone: '#7A2BFF', sub: 'Design briefs' },
    { id: 'creative',   label: 'My Uploads', icon: 'palette',  tone: '#0AA0B5', sub: 'Creative Hub' },
  ];

  return (
    <div style={{ minHeight: '100%', background: 'transparent' }}>
      <TopBar right={<button style={iconBtn(th)}><Icon name="share" size={17} color={th.ink} stroke={2} /></button>} />

      {/* identity */}
      <div style={{ padding: '0 20px 18px', display: 'flex', alignItems: 'center', gap: 16 }}>
        <EditableAvatar size={92} tone={team.tone} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <H size={30} weight={700} style={{ textTransform: 'uppercase' }}>{p.name}</H>
          <div style={{ fontFamily: th.mono, fontSize: 12, color: th.muted, marginTop: 2 }}>{p.handle}</div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 9, padding: '5px 11px', borderRadius: 999, background: hexA(th.accent, 0.14), border: '1px solid ' + hexA(th.accent, 0.35) }}>
            <Icon name={cur.icon} size={13} color={th.accent} stroke={2.2} fill={cur.icon === 'star' || cur.icon === 'bolt' ? th.accent : 'none'} />
            <span style={{ fontFamily: th.display, fontWeight: 700, fontSize: 13, color: th.accent, textTransform: 'uppercase', letterSpacing: '0.02em' }}>{cur.name}</span>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 20px 130px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* rank progress */}
        <Card style={{ padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
            <Kicker tone={th.accent}>Fan Rank</Kicker>
            <span style={{ fontFamily: th.mono, fontSize: 11, color: th.muted }}>{p.points.toLocaleString()} pts</span>
          </div>
          <div style={{ marginBottom: 10 }}>
            <H size={26} weight={700} style={{ textTransform: 'uppercase', lineHeight: 1 }}>{cur.name}</H>
          </div>
          <Bar pct={isMax ? 100 : within} />
          {!isMax && <div style={{ textAlign: 'right', marginTop: 8, fontFamily: th.mono, fontSize: 10.5, color: th.muted, letterSpacing: '0.03em', textTransform: 'uppercase' }}>{(next.at - p.points).toLocaleString()} pts to {next.name}</div>}
          {/* rank ladder */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14 }}>
            {ranks.map((r, i) => (
              <div key={r.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, flex: 1 }}>
                <div style={{
                  width: 30, height: 30, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: i <= ri ? th.accent : th.panel, border: '1px solid ' + (i <= ri ? th.accent : th.hairline),
                  boxShadow: i === ri ? glow(th.accent, 12) : 'none',
                }}>
                  <Icon name={r.icon} size={15} color={i <= ri ? '#fff' : th.faint} stroke={2.2} fill={(r.icon === 'star' || r.icon === 'bolt') && i <= ri ? '#fff' : 'none'} />
                </div>
                <span style={{ fontFamily: th.mono, fontSize: 7.5, color: i === ri ? th.ink : th.faint, letterSpacing: '0.02em', textTransform: 'uppercase', textAlign: 'center', lineHeight: 1.1 }}>{r.name.split(' ')[0]}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* favourites */}
        <div style={{ display: 'flex', gap: 12 }}>
          <Card style={{ flex: 1, padding: 0, overflow: 'hidden' }}>
            <div style={{ position: 'relative' }}>
              <PlaceholderImg label="" tone={drvTeam.tone} ratio="16/9" noCaption src={img('house', drv.team)} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }} />
              <div style={{ position: 'absolute', left: 12, bottom: 10 }}>
                <div style={{ fontFamily: th.mono, fontSize: 8.5, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Fav Driver</div>
                <div style={{ fontFamily: th.display, fontWeight: 700, fontSize: 18, color: '#fff', textTransform: 'uppercase' }}>{drv.first} {drv.last}</div>
              </div>
              <div style={{ position: 'absolute', top: 8, right: 10, fontFamily: th.display, fontWeight: 700, fontSize: 24, color: '#fff', textShadow: '0 0 12px ' + hexA(drvTeam.tone, 0.8) }}>{drv.num}</div>
            </div>
          </Card>
          <Card style={{ flex: 1, padding: 0, overflow: 'hidden' }}>
            <div style={{ position: 'relative' }}>
              <PlaceholderImg label="" tone={team.tone} ratio="16/9" noCaption src={img('house', p.favTeam)} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }} />
              <div style={{ position: 'absolute', left: 12, bottom: 10 }}>
                <div style={{ fontFamily: th.mono, fontSize: 8.5, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Fav Team</div>
                <div style={{ fontFamily: th.display, fontWeight: 700, fontSize: 18, color: '#fff', textTransform: 'uppercase' }}>{team.name}</div>
              </div>
            </div>
          </Card>
        </div>

        {/* prediction stats + streak */}
        <div><Sect>Predictions</Sect>
          <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
            <StatTile value={accuracy + '%'} label="Accuracy" tone={th.accent} icon="target" />
            <StatTile value={p.predictions.correct} label="Correct calls" tone={th.accent} icon="check" />
            <StatTile value={'#' + p.communityRank.toLocaleString()} label="Community" tone={th.accent} icon="users" />
          </div>
          {/* streak banner */}
          <div onClick={() => onOpenSub('streak')} style={{
            marginTop: 12, cursor: 'pointer', borderRadius: th.style === 'crisp' ? 16 : th.radius,
            background: 'linear-gradient(120deg, ' + hexA('#7A2BFF', 0.22) + ', ' + hexA('#E8341C', 0.18) + ')',
            border: '1px solid ' + hexA('#E8341C', 0.4), padding: 16, position: 'relative', overflow: 'hidden',
            boxShadow: glow('#E8341C', 16),
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 46, height: 46, borderRadius: 999, background: hexA('#E8341C', 0.25), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon name="fire" size={26} color="#FF6B45" stroke={2} fill="#FF6B45" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: th.mono, fontSize: 9.5, color: th.muted, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Prediction Streak</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 7 }}>
                  <span style={{ fontFamily: th.display, fontWeight: 700, fontSize: 36, color: th.ink, lineHeight: 0.9 }}>{p.streak}</span>
                  <span style={{ fontFamily: th.sans, fontWeight: 600, fontSize: 14, color: th.body }}>in a row</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: th.mono, fontSize: 9.5, color: th.muted, textTransform: 'uppercase' }}>Best</div>
                <div style={{ fontFamily: th.display, fontWeight: 700, fontSize: 22, color: th.body }}>{p.bestStreak}</div>
              </div>
              <Icon name="chevron" size={18} color={th.muted} stroke={2.2} />
            </div>
          </div>
        </div>

        {/* badges */}
        <div><Sect right={<span style={{ fontFamily: th.mono, fontSize: 10.5, color: th.faint }}>{window.BADGES.filter(b => b.earned).length}/{window.BADGES.length}</span>}>Achievements</Sect>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 11, marginTop: 12 }}>
            {window.BADGES.map(b => (
              <div key={b.id} style={{ textAlign: 'center', opacity: b.earned ? 1 : 0.4 }}>
                <div style={{
                  aspectRatio: '1/1', borderRadius: th.style === 'crisp' ? 16 : th.chip, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: b.earned ? hexA(b.tone, 0.16) : th.panel, border: '1px solid ' + (b.earned ? hexA(b.tone, 0.5) : th.hairline),
                  boxShadow: b.earned ? glow(b.tone, 12) : 'none',
                }}>
                  <Icon name={b.icon} size={24} color={b.earned ? b.tone : th.faint} stroke={2} fill={b.earned && (b.icon === 'star' || b.icon === 'fire' || b.icon === 'medal') ? b.tone : 'none'} />
                </div>
                <div style={{ fontFamily: th.mono, fontSize: 8, color: b.earned ? th.body : th.faint, letterSpacing: '0.02em', textTransform: 'uppercase', marginTop: 6, lineHeight: 1.15 }}>{b.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* hub grid */}
        <div><Sect>Your Stuff</Sect>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 11, marginTop: 12 }}>
            {hubs.map(hub => (
              <Card key={hub.id} onClick={() => onOpenSub(hub.id)} style={{ padding: 15 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: th.style === 'crisp' ? 13 : th.chip, flexShrink: 0, background: hexA(hub.tone, 0.16), border: '1px solid ' + hexA(hub.tone, 0.4), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name={hub.icon} size={22} color={hub.tone} stroke={2} fill={hub.icon === 'flag' ? 'none' : 'none'} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: th.display, fontWeight: 700, fontSize: 16, color: th.ink, textTransform: 'uppercase' }}>{hub.label}</div>
                    <div style={{ fontFamily: th.mono, fontSize: 9, color: th.faint, letterSpacing: '0.03em', textTransform: 'uppercase', marginTop: 2 }}>{hub.sub}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Streak leaderboard (sub-screen) ─────────────────────────────────────────
function StreakScreen({ onBack }) {
  const th = useTheme();
  const p = window.PROFILE;
  return (
    <div style={{ minHeight: '100%', background: 'transparent' }}>
      <TopBar onBack={onBack} />
      <ScreenHeader kicker="Predictions" title="Streaks" />
      <div style={{ padding: '0 20px 130px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{
          borderRadius: th.style === 'crisp' ? 20 : th.radius, padding: 20, position: 'relative', overflow: 'hidden',
          background: 'linear-gradient(120deg, ' + hexA('#7A2BFF', 0.25) + ', ' + hexA('#E8341C', 0.2) + ')',
          border: '1px solid ' + hexA('#E8341C', 0.4), boxShadow: glow('#E8341C', 20),
        }}>
          <Icon name="fire" size={120} color="#FF6B45" fill="#FF6B45" stroke={1.5} style={{ position: 'absolute', right: -20, top: -20, opacity: 0.18 }} />
          <Kicker tone="#FF6B45">Your Current Streak</Kicker>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 8 }}>
            <span style={{ fontFamily: th.display, fontWeight: 700, fontSize: 64, color: th.ink, lineHeight: 0.85 }}>{p.streak}</span>
            <span style={{ fontFamily: th.sans, fontWeight: 600, fontSize: 18, color: th.body }}>correct in a row</span>
          </div>
          <div style={{ fontFamily: th.mono, fontSize: 11, color: th.muted, marginTop: 10, letterSpacing: '0.03em' }}>PERSONAL BEST · {p.bestStreak} · KEEP IT ALIVE THIS WEEKEND</div>
        </div>

        <div style={{ fontFamily: th.sans, fontSize: 14, color: th.muted, lineHeight: 1.5, marginTop: -6 }}>
          Every correct call grows your streak — one wrong prediction resets it. The longest active streaks top the board.
        </div>

        <div><Sect>Longest Active Streaks</Sect>
          <div style={{ marginTop: 12 }}>
            <Leaderboard rows={window.STREAK_BOARD} valueKey="streak" icon="fire" />
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ProfileScreen, StreakScreen });
