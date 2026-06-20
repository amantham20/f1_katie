// screen-scrapbook.jsx — F1 Season Scrapbook: per-race notes, photos, ratings, predictions, DOTD, ticket

function Stars({ value, onChange, size = 18 }) {
  const th = useTheme();
  return (
    <div style={{ display: 'flex', gap: 3 }}>
      {[1, 2, 3, 4, 5].map(n => (
        <button key={n} onClick={onChange ? () => onChange(n) : undefined} style={{ border: 'none', background: 'transparent', padding: 0, cursor: onChange ? 'pointer' : 'default', lineHeight: 0 }}>
          <Icon name="star" size={size} color={n <= value ? '#F5A524' : th.faint} fill={n <= value ? '#F5A524' : 'none'} stroke={2} />
        </button>
      ))}
    </div>
  );
}

function ScrapEntry({ entry }) {
  const th = useTheme();
  const e = entry;
  const dotd = DR(e.dotd); const dotdTeam = TM(dotd.team);
  const [rating, setRating] = React.useState(e.rating);
  const [ticket, setTicket] = React.useState(e.ticket);
  const ticketRef = React.useRef(null);

  return (
    <Card style={{ padding: 0 }}>
      {/* header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '15px 16px 12px' }}>
        <div style={{ fontSize: 30 }}>{e.flag}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <H size={22} weight={700} style={{ textTransform: 'uppercase' }}>{e.city}</H>
            {e.attended && <Chip tone={th.accent}>Attended</Chip>}
          </div>
          <div style={{ fontFamily: th.mono, fontSize: 10.5, color: th.faint, marginTop: 2, letterSpacing: '0.03em', textTransform: 'uppercase' }}>Round {e.round} · {e.date}</div>
        </div>
        <Stars value={rating} onChange={setRating} />
      </div>

      {/* photos (bulk) */}
      {e.attended && (
        <div style={{ display: 'flex', gap: 7, padding: '0 16px 13px', overflowX: 'auto' }}>
          {['feed-grandstand', 'feed-podium', 'feed-fans', 'feed-garage'].map((p, i) => (
            <div key={i} style={{ flexShrink: 0, width: 92, borderRadius: 10, overflow: 'hidden' }}>
              <PlaceholderImg label="" tone={th.accent} ratio="1/1" noCaption src={'img/' + p + '.png'} />
            </div>
          ))}
          <button style={{ flexShrink: 0, width: 92, aspectRatio: '1/1', borderRadius: 10, border: '1.5px dashed ' + th.hairline, background: th.panel, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, color: th.muted }}>
            <Icon name="plus" size={18} color={th.muted} stroke={2.2} />
            <span style={{ fontFamily: th.mono, fontSize: 8, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{e.photos}</span>
          </button>
        </div>
      )}

      {/* note */}
      <div style={{ padding: '0 16px' }}>
        <p style={{ fontFamily: th.sans, fontSize: 14.5, lineHeight: 1.5, color: th.body, margin: 0, fontWeight: 440 }}>{e.note}</p>
      </div>

      {/* meta row: DOTD + prediction + ticket */}
      <div style={{ display: 'flex', gap: 10, padding: 16, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, flex: 1, minWidth: 150, background: th.panel, border: '1px solid ' + th.hairline, borderRadius: th.style === 'crisp' ? 12 : th.chip, padding: '9px 11px' }}>
          <Avatar name={dotd.first + ' ' + dotd.last} size={32} tone={dotdTeam.tone} ring />
          <div>
            <div style={{ fontFamily: th.mono, fontSize: 8.5, color: th.faint, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Driver of the Day</div>
            <div style={{ fontFamily: th.sans, fontWeight: 600, fontSize: 13.5, color: th.ink }}>{dotd.first} {dotd.last}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, flex: 1, minWidth: 150, background: th.panel, border: '1px solid ' + th.hairline, borderRadius: th.style === 'crisp' ? 12 : th.chip, padding: '9px 11px' }}>
          <Icon name="bolt" size={20} color={th.accent} stroke={2} fill={th.accent} />
          <div>
            <div style={{ fontFamily: th.mono, fontSize: 8.5, color: th.faint, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Prediction</div>
            <div style={{ fontFamily: th.sans, fontWeight: 600, fontSize: 13.5, color: th.ink }}>{e.pred}</div>
          </div>
        </div>
      </div>

      {/* ticket */}
      <div style={{ padding: '0 16px 16px' }}>
        {ticket ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, borderRadius: th.style === 'crisp' ? 12 : th.chip, padding: '12px 14px', background: hexA(th.accent, 0.1), border: '1px dashed ' + hexA(th.accent, 0.45) }}>
            <Icon name="ticket" size={22} color={th.accent} stroke={2} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: th.display, fontWeight: 700, fontSize: 15, color: th.ink, textTransform: 'uppercase' }}>{e.city} GP · Grandstand</div>
              <div style={{ fontFamily: th.mono, fontSize: 9.5, color: th.muted, marginTop: 1 }}>Ticket saved to scrapbook</div>
            </div>
            <Icon name="check" size={16} color={th.accent} stroke={3} />
          </div>
        ) : (
          <button onClick={() => ticketRef.current && ticketRef.current.click()} style={{
            width: '100%', borderRadius: th.style === 'crisp' ? 12 : th.chip, padding: '12px', cursor: 'pointer',
            background: 'transparent', border: '1.5px dashed ' + th.hairline, color: th.muted,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: th.sans, fontWeight: 600, fontSize: 13.5,
          }}>
            <Icon name="ticket" size={17} color={th.muted} stroke={2} /> Upload your ticket
          </button>
        )}
        <input ref={ticketRef} type="file" accept="image/*" onChange={() => setTicket(true)} style={{ display: 'none' }} />
      </div>
    </Card>
  );
}

function ScrapbookScreen({ onBack }) {
  const th = useTheme();
  const entries = window.SCRAPBOOK;
  const attended = entries.filter(e => e.attended).length;
  const avg = (entries.reduce((s, e) => s + e.rating, 0) / entries.length).toFixed(1);
  return (
    <div style={{ minHeight: '100%', background: 'transparent' }}>
      <TopBar onBack={onBack} right={<span style={{ fontFamily: th.mono, fontSize: 11, color: th.muted }}>2026</span>} />
      <ScreenHeader kicker="Your Season, Race by Race" title="Scrapbook" />
      <div style={{ padding: '0 20px 130px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <StatTile value={entries.length} label="Races logged" tone={th.accent} icon="book" />
          <StatTile value={attended} label="Attended live" tone={th.accent} icon="location" />
          <StatTile value={avg} label="Avg rating" tone={th.accent} icon="star" glowing />
        </div>
        {entries.map(e => <ScrapEntry key={e.round} entry={e} />)}
        <button style={{
          border: '1.5px dashed ' + th.hairline, background: 'transparent', cursor: 'pointer',
          borderRadius: th.radius, padding: '15px', color: th.muted,
          fontFamily: th.sans, fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
        }}><Icon name="plus" size={17} color={th.muted} stroke={2.2} /> Log another race</button>
      </div>
    </div>
  );
}

Object.assign(window, { ScrapbookScreen });
