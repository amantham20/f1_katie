// screen-race.jsx — Race Weekend Hub + Track Explorer

function RaceScreen({ onOpenTrack }) {
  const th = useTheme();
  const [tab, setTab] = React.useState('hub');
  return (
    <div style={{ minHeight: '100%', background: 'transparent' }}>
      <TopBar right={<span style={{ fontFamily: th.mono, fontSize: 11, color: th.muted, letterSpacing: '0.04em' }}>R{window.RACE_HUB.round} / 14</span>} />
      <ScreenHeader kicker="Grand Prix Weekend" title="Race" />
      <div style={{ padding: '0 20px 16px' }}>
        <SegTabs tabs={[{ id: 'hub', label: 'Weekend Hub' }, { id: 'tracks', label: 'Track Explorer' }]} active={tab} onChange={setTab} />
      </div>
      <div style={{ padding: '0 20px 130px' }}>
        {tab === 'hub' ? <WeekendHub /> : <TrackExplorer onOpenTrack={onOpenTrack} />}
      </div>
    </div>
  );
}

// ── Race Weekend Hub ────────────────────────────────────────────────────────
function WeekendHub() {
  const th = useTheme();
  const r = window.RACE_HUB;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* hero */}
      <div style={{ borderRadius: th.style === 'crisp' ? 22 : th.radius, overflow: 'hidden', position: 'relative', boxShadow: glow(th.accent, 24) }}>
        <PlaceholderImg label="" tone={th.accent} ratio="16/9" noCaption src={img('track', 'monza')}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,7,10,0.92) 8%, rgba(6,7,10,0.2) 60%, transparent)' }} />
        </PlaceholderImg>
        <div style={{ position: 'absolute', left: 18, right: 18, bottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 30 }}>{r.flag}</span>
            <Kicker tone={th.accent}>Round {r.round} · This Weekend</Kicker>
          </div>
          <H size={34} weight={700} style={{ color: '#fff', textTransform: 'uppercase', marginTop: 6 }}>{r.city} GP</H>
          <div style={{ fontFamily: th.mono, fontSize: 11, color: 'rgba(255,255,255,0.75)', marginTop: 3 }}>{r.circuit}</div>
        </div>
        <div style={{ position: 'absolute', top: 14, right: 14, textAlign: 'right', background: hexA('#000', 0.4), borderRadius: 12, padding: '8px 12px', backdropFilter: 'blur(6px)' }}>
          <div style={{ fontFamily: th.display, fontWeight: 700, fontSize: 30, color: th.accent, lineHeight: 0.85, textShadow: '0 0 14px ' + hexA(th.accent, 0.6) }}>3</div>
          <div style={{ fontFamily: th.mono, fontSize: 8.5, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Days to lights</div>
        </div>
      </div>

      {/* schedule */}
      <div><Sect>Schedule</Sect>
        <Card style={{ padding: '4px 16px', marginTop: 12 }}>
          {r.sessions.map((s, i) => (
            <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '13px 0', borderTop: i ? '1px solid ' + th.hairline : 'none' }}>
              <div style={{ width: 38, textAlign: 'center' }}>
                <div style={{ fontFamily: th.mono, fontSize: 10, color: th.faint, textTransform: 'uppercase' }}>{s.day}</div>
                <div style={{ fontFamily: th.display, fontWeight: 700, fontSize: 16, color: s.done ? th.faint : th.ink }}>{s.time}</div>
              </div>
              <span style={{ width: 3, height: 30, borderRadius: 2, background: s.hot ? th.accent : s.done ? th.faint : th.hairline, boxShadow: s.hot ? glow(th.accent, 10) : 'none' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: th.sans, fontWeight: 600, fontSize: 15, color: s.done ? th.muted : th.ink }}>{s.label}</div>
              </div>
              {s.done ? <Chip>Done</Chip> : s.hot ? <Chip solid>Key</Chip> : <Icon name="clock" size={16} color={th.faint} stroke={2} />}
            </div>
          ))}
        </Card>
      </div>

      {/* weather */}
      <div><Sect>Weather</Sect>
        <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
          {r.weather.map(w => (
            <Card key={w.day} style={{ flex: 1, padding: 14, textAlign: 'center' }}>
              <div style={{ fontFamily: th.mono, fontSize: 10, color: th.faint, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{w.day}</div>
              <div style={{ display: 'flex', justifyContent: 'center', margin: '8px 0' }}><Icon name={w.icon} size={26} color={w.icon === 'sun' ? '#F5A524' : th.muted} stroke={2} /></div>
              <div style={{ fontFamily: th.display, fontWeight: 700, fontSize: 24, color: th.ink }}>{w.temp}°</div>
              <div style={{ fontFamily: th.mono, fontSize: 9.5, color: w.rain > 50 ? th.accent : th.muted, marginTop: 3 }}>{w.rain}% rain</div>
            </Card>
          ))}
        </div>
      </div>

      {/* predictions / polls */}
      <div><Sect>Fan Polls</Sect>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
          {r.polls.map(p => <Card key={p.id} style={{ padding: 16 }}><PollWidget poll={p} /></Card>)}
        </div>
      </div>

      {/* community chat preview */}
      <div><Sect>Weekend Chat</Sect>
        <Card style={{ padding: 16, marginTop: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {window.FEED.slice(0, 2).map(p => (
              <div key={p.id} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <Avatar name={p.author} size={32} tone={TM(p.team).tone} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: th.mono, fontSize: 10.5, color: th.faint }}>{p.handle} · {p.when}</div>
                  <div style={{ fontFamily: th.sans, fontSize: 13.5, color: th.body, marginTop: 2, lineHeight: 1.35 }}>{p.text}</div>
                </div>
              </div>
            ))}
          </div>
          <button style={{
            width: '100%', marginTop: 14, border: '1px solid ' + th.hairline, background: th.panel, color: th.ink, cursor: 'pointer',
            borderRadius: th.style === 'crisp' ? 999 : th.chip, padding: '11px', fontFamily: th.sans, fontWeight: 600, fontSize: 14,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
          }}><Icon name="comment" size={16} color={th.accent} stroke={2} /> Join the weekend chat</button>
        </Card>
      </div>
    </div>
  );
}

// ── Track Explorer ──────────────────────────────────────────────────────────
function TrackExplorer({ onOpenTrack }) {
  const th = useTheme();
  const visited = window.TRACKS.filter(t => t.visited).length;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Card style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 12 }}>
          <div>
            <Kicker tone={th.accent}>Circuits Checked In</Kicker>
            <H size={26} weight={700} style={{ marginTop: 6 }}>{visited} of {window.TRACKS.length} tracks</H>
          </div>
          <Icon name="map" size={30} color={th.accent} stroke={2} />
        </div>
        <Bar pct={Math.round(visited / window.TRACKS.length * 100)} />
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 13 }}>
        {window.TRACKS.map(t => (
          <Card key={t.id} onClick={() => onOpenTrack(t)} style={{ position: 'relative' }}>
            <div style={{ position: 'relative' }}>
              <PlaceholderImg label="" tone={th.accent} ratio="4/3" noCaption src={img('track', t.art)} />
              {t.visited && <div style={{ position: 'absolute', top: 8, right: 8, width: 24, height: 24, borderRadius: 999, background: th.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: glow(th.accent, 10) }}><Icon name="check" size={14} color="#fff" stroke={3} /></div>}
              {t.night && <div style={{ position: 'absolute', top: 8, left: 8 }}><Chip tone="#0AA0B5" solid style={{ background: '#0AA0B5' }}>Night</Chip></div>}
            </div>
            <div style={{ padding: '11px 13px 13px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span style={{ fontSize: 15 }}>{t.flag}</span>
                <H size={18} weight={700} style={{ textTransform: 'uppercase' }}>{t.name}</H>
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 7, fontFamily: th.mono, fontSize: 9.5, color: th.faint, letterSpacing: '0.03em', textTransform: 'uppercase' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icon name="camera" size={11} color={th.faint} stroke={2} />{t.photos}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icon name="location" size={11} color={th.faint} stroke={2} />{t.tips}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ── Track detail ────────────────────────────────────────────────────────────
function TrackScreen({ track, onBack }) {
  const th = useTheme();
  const t = track;
  const [checked, setChecked] = React.useState(t.visited);
  const tips = window.TRACK_TIPS.filter(x => x.track === t.id);
  return (
    <div style={{ minHeight: '100%', background: 'transparent' }}>
      <TopBar onBack={onBack} right={<span style={{ fontSize: 22 }}>{t.flag}</span>} />
      <div style={{ padding: '0 20px 130px' }}>
        <div style={{ borderRadius: th.style === 'crisp' ? 20 : th.radius, overflow: 'hidden', boxShadow: glow(t.night ? '#0AA0B5' : th.accent, 24) }}>
          <PlaceholderImg label="" tone={th.accent} ratio="16/11" noCaption src={img('track', t.art)} />
        </div>
        <div style={{ marginTop: 16 }}>
          <Kicker tone={t.night ? '#0AA0B5' : th.accent}>{t.country}{t.night ? ' · Night Race' : ''}</Kicker>
          <H size={40} weight={700} style={{ textTransform: 'uppercase', marginTop: 6 }}>{t.name}</H>
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <StatTile value={t.len} label="Lap length" tone={th.accent} icon="map" />
          <StatTile value={t.laps} label="Race laps" tone={th.accent} icon="flag" />
          <StatTile value={t.photos} label="Fan photos" tone={th.accent} icon="camera" />
        </div>

        {/* check-in (earns a stamp) */}
        <button onClick={() => setChecked(true)} disabled={checked} style={{
          width: '100%', marginTop: 14, border: 'none', cursor: checked ? 'default' : 'pointer',
          background: checked ? th.panel : th.accent, color: checked ? th.ink : '#fff',
          borderRadius: th.style === 'crisp' ? 999 : th.chip, padding: '14px', fontFamily: th.sans, fontWeight: 700, fontSize: 15,
          boxShadow: checked ? 'none' : glow(th.accent, 18), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
        }}>
          {checked ? <><Icon name="check" size={18} color={th.accent} stroke={3} /> Checked in — stamp collected</> : <><Icon name="location" size={18} color="#fff" stroke={2.2} /> Check in & collect stamp</>}
        </button>

        {/* photos */}
        <div style={{ marginTop: 22 }}><Sect right={<button style={{ border: 'none', background: 'transparent', color: th.accent, cursor: 'pointer', fontFamily: th.mono, fontSize: 10.5, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 4 }}><Icon name="upload" size={13} color={th.accent} stroke={2.2} />Add</button>}>Photos</Sect></div>
        <div style={{ display: 'flex', gap: 9, marginTop: 12, overflowX: 'auto', paddingBottom: 4 }}>
          {['feed-grandstand', 'feed-garage', 'feed-fans', 'feed-podium'].map((p, i) => (
            <div key={i} style={{ flexShrink: 0, width: 130, borderRadius: th.style === 'crisp' ? 12 : th.chip, overflow: 'hidden' }}>
              <PlaceholderImg label="" tone={th.accent} ratio="3/4" noCaption src={'img/' + p + '.png'} />
            </div>
          ))}
        </div>

        {/* tips */}
        <div style={{ marginTop: 22 }}><Sect>Fan Tips</Sect></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 11, marginTop: 12 }}>
          {(tips.length ? tips : window.TRACK_TIPS).map(tip => (
            <Card key={tip.id} style={{ padding: 14 }}>
              <div style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                <Avatar name={tip.author.replace('@', '')} size={34} tone={th.accent} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: th.mono, fontSize: 10.5, color: th.faint }}>{tip.author}</div>
                  <p style={{ fontFamily: th.sans, fontSize: 14, color: th.body, margin: '3px 0 0', lineHeight: 1.4 }}>{tip.text}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, color: th.muted }}>
                    <Icon name="heart" size={14} color={th.muted} stroke={2} />
                    <span style={{ fontFamily: th.mono, fontSize: 11 }}>{tip.likes}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { RaceScreen, TrackScreen });
