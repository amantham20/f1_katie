// screen-news.jsx — News feed (3 layouts) + article detail

function teamOf(id) { return window.TEAMS[window.DRIVERS.find(d => d.id === id)?.team] || {}; }

// ── Article detail ────────────────────────────────────────────────────────
function ArticleView({ article, onBack }) {
  const th = useTheme();
  const a = article;
  return (
    <div style={{ minHeight: '100%', background: 'transparent' }}>
      <TopBar onBack={onBack} right={
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={iconBtn(th)}><Icon name="bookmark" size={18} color={th.ink} stroke={2} /></button>
          <button style={iconBtn(th)}><Icon name="share" size={17} color={th.ink} stroke={2} /></button>
        </div>
      } />
      <div style={{ padding: '0 20px 40px' }}>
        <Kicker tone={a.tone}>{a.cat}</Kicker>
        <H size={33} weight={700} lh={1.0} style={{ margin: '12px 0 12px' }}>{a.title}</H>
        <p style={{ fontFamily: th.sans, fontSize: 16.5, lineHeight: 1.45, color: th.muted, margin: '0 0 16px', fontWeight: 450 }}>{a.dek}</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18, fontFamily: th.mono, fontSize: 11, color: th.faint, letterSpacing: '0.03em' }}>
          <span style={{ color: th.ink, fontWeight: 500 }}>{a.author.toUpperCase()}</span>
          <span style={{ width: 3, height: 3, borderRadius: 2, background: th.faint }} />
          <span>{a.when}</span>
          <span style={{ width: 3, height: 3, borderRadius: 2, background: th.faint }} />
          <span>{a.read} MIN READ</span>
        </div>
        <Card style={{ marginBottom: 22 }}>
          <PlaceholderImg label={a.img} tone={a.tone} ratio="16/10" big src={img('news', a.id)} />
        </Card>
        {a.body.map((para, i) => (
          <p key={i} style={{
            fontFamily: th.sans, fontSize: 17, lineHeight: 1.6, color: th.body,
            margin: '0 0 18px', fontWeight: 420,
          }}>
            {i === 0 ? <span style={{ fontFamily: th.display, fontSize: 32, lineHeight: 0.8, float: 'left', marginRight: 9, marginTop: 4, color: a.tone, fontWeight: 700 }}>{para.charAt(0)}</span> : null}
            {i === 0 ? para.slice(1) : para}
          </p>
        ))}
        <div style={{ height: 1, background: th.hairline, margin: '8px 0 18px' }} />
        <div style={{ fontFamily: th.mono, fontSize: 11, color: th.faint, letterSpacing: '0.04em', textTransform: 'uppercase' }}>More from {a.cat}</div>
        <div style={{ display: 'flex', gap: 12, marginTop: 14, overflowX: 'auto', paddingBottom: 4 }}>
          {window.NEWS.filter(n => n.id !== a.id).slice(0, 3).map(n => (
            <div key={n.id} style={{ minWidth: 168, flexShrink: 0 }}>
              <Card style={{ marginBottom: 8 }}><PlaceholderImg label={n.kicker} tone={n.tone} height={92} src={img('news', n.id)} /></Card>
              <H size={17} weight={600} lh={1.05}>{n.title}</H>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function iconBtn(th) {
  return {
    width: 36, height: 36, borderRadius: th.style === 'crisp' ? 999 : 8,
    border: '0.5px solid ' + th.hairline, background: th.surface, cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
  };
}

// ── Mini standings widget ─────────────────────────────────────────────────
function StandingsStrip() {
  const th = useTheme();
  const top = window.STANDINGS.slice(0, 3);
  const lead = top[0].pts - top[1].pts;
  return (
    <Card style={{ padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <Kicker tone={th.accent}>Drivers' Championship</Kicker>
        <span style={{ fontFamily: th.mono, fontSize: 10.5, color: th.faint }}>R7 / 14</span>
      </div>
      {top.map((s, i) => {
        const d = window.DRIVERS.find(x => x.id === s.id); const tm = window.TEAMS[d.team];
        return (
          <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '8px 0', borderTop: i ? '1px solid ' + th.hairline : 'none' }}>
            <span style={{ fontFamily: th.display, fontSize: 22, fontWeight: 700, color: th.ink, width: 18 }}>{i + 1}</span>
            <span style={{ width: 4, height: 26, background: tm.tone, borderRadius: 2 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: th.sans, fontWeight: 600, fontSize: 15, color: th.ink }}>{d.first} {d.last}</div>
              <div style={{ fontFamily: th.mono, fontSize: 10, color: th.faint, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{tm.name} · {d.code}</div>
            </div>
            <span style={{ fontFamily: th.mono, fontWeight: 600, fontSize: 15, color: th.ink, fontVariantNumeric: 'tabular-nums' }}>{s.pts}</span>
          </div>
        );
      })}
      <div style={{ marginTop: 4, fontFamily: th.mono, fontSize: 10.5, color: th.muted, letterSpacing: '0.03em' }}>
        +{lead} PTS LEAD AT THE TOP
      </div>
    </Card>
  );
}

// ── Next race countdown ───────────────────────────────────────────────────
function NextRace() {
  const th = useTheme();
  const r = window.RACES.find(x => x.next) || window.RACES[7];
  return (
    <Card style={{ padding: 0 }}>
      <div style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ fontSize: 34, lineHeight: 1 }}>{r.flag}</div>
        <div style={{ flex: 1 }}>
          <Kicker tone={th.accent}>Round {r.round} · Up Next</Kicker>
          <H size={24} weight={700} style={{ marginTop: 4 }}>{r.city} GP</H>
          <div style={{ fontFamily: th.mono, fontSize: 11, color: th.faint, marginTop: 3, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{r.country} · {r.date}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: th.display, fontSize: 40, fontWeight: 700, color: th.accent, lineHeight: 0.9 }}>3</div>
          <div style={{ fontFamily: th.mono, fontSize: 9.5, color: th.muted, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Days</div>
        </div>
      </div>
    </Card>
  );
}

// ── Story rows for different layouts ──────────────────────────────────────
function LeadCard({ n, onOpen }) {
  const th = useTheme();
  return (
    <Card onClick={() => onOpen(n)}>
      <PlaceholderImg label={n.img} tone={n.tone} ratio="16/10" big src={img('news', n.id)}>
        <div style={{ position: 'absolute', top: 12, left: 12 }}>
          <Chip tone={n.tone} solid>{n.cat}</Chip>
        </div>
      </PlaceholderImg>
      <div style={{ padding: 16 }}>
        <H size={26} weight={700} lh={1.02}>{n.title}</H>
        <p style={{ fontFamily: th.sans, fontSize: 14.5, lineHeight: 1.4, color: th.muted, margin: '8px 0 0', fontWeight: 440 }}>{n.dek}</p>
        <div style={{ display: 'flex', gap: 8, marginTop: 12, fontFamily: th.mono, fontSize: 10.5, color: th.faint, letterSpacing: '0.03em', textTransform: 'uppercase' }}>
          <span style={{ color: th.ink }}>{n.author}</span><span>·</span><span>{n.when}</span><span>·</span><span>{n.read} min</span>
        </div>
      </div>
    </Card>
  );
}

function StoryRow({ n, onOpen }) {
  const th = useTheme();
  return (
    <div onClick={() => onOpen(n)} style={{ display: 'flex', gap: 13, cursor: 'pointer', padding: '2px 0' }}>
      <div style={{ flex: 1 }}>
        <Kicker tone={n.tone}>{n.cat}</Kicker>
        <H size={19} weight={600} lh={1.08} style={{ marginTop: 6 }}>{n.title}</H>
        <div style={{ display: 'flex', gap: 7, marginTop: 8, fontFamily: th.mono, fontSize: 10, color: th.faint, letterSpacing: '0.03em', textTransform: 'uppercase' }}>
          <span>{n.when}</span><span>·</span><span>{n.read} min read</span>
        </div>
      </div>
      <Card style={{ flexShrink: 0, width: 104 }}><PlaceholderImg label={n.kicker} tone={n.tone} height={92} src={img('news', n.id)} /></Card>
    </div>
  );
}

// ── Feed (default vertical layout) ────────────────────────────────────────
function NewsFeed({ onOpen }) {
  const th = useTheme();
  const [lead, ...rest] = window.NEWS;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <NextRace />
      <LeadCard n={lead} onOpen={onOpen} />
      <StandingsStrip />
      <SectionLabel>Latest</SectionLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {rest.map((n, i) => (
          <React.Fragment key={n.id}>
            <StoryRow n={n} onOpen={onOpen} />
            {i < rest.length - 1 && <div style={{ height: 1, background: th.hairline }} />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

// ── Magazine (hero + 2-col grid) ──────────────────────────────────────────
function NewsMagazine({ onOpen }) {
  const th = useTheme();
  const [lead, ...rest] = window.NEWS;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <LeadCard n={lead} onOpen={onOpen} />
      <NextRace />
      <SectionLabel>The Grid</SectionLabel>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 13 }}>
        {rest.map((n) => (
          <Card key={n.id} onClick={() => onOpen(n)}>
            <PlaceholderImg label={n.kicker} tone={n.tone} ratio="4/3" src={img('news', n.id)} />
            <div style={{ padding: 12 }}>
              <Kicker tone={n.tone}>{n.cat}</Kicker>
              <H size={17} weight={600} lh={1.06} style={{ marginTop: 6 }}>{n.title}</H>
              <div style={{ marginTop: 8, fontFamily: th.mono, fontSize: 9.5, color: th.faint, letterSpacing: '0.03em', textTransform: 'uppercase' }}>{n.when} · {n.read} min</div>
            </div>
          </Card>
        ))}
      </div>
      <StandingsStrip />
    </div>
  );
}

// ── Headlines (dense, numbered, condensed) ────────────────────────────────
function NewsHeadlines({ onOpen }) {
  const th = useTheme();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <NextRace />
      <Card style={{ padding: '4px 16px' }}>
        {window.NEWS.map((n, i) => (
          <div key={n.id} onClick={() => onOpen(n)} style={{
            display: 'flex', gap: 14, alignItems: 'baseline', cursor: 'pointer',
            padding: '15px 0', borderTop: i ? '1px solid ' + th.hairline : 'none',
          }}>
            <span style={{ fontFamily: th.mono, fontSize: 12, color: n.tone, fontWeight: 600, width: 22, flexShrink: 0 }}>{String(i + 1).padStart(2, '0')}</span>
            <div style={{ flex: 1 }}>
              <H size={20} weight={600} lh={1.05}>{n.title}</H>
              <div style={{ display: 'flex', gap: 8, marginTop: 6, alignItems: 'center' }}>
                <Kicker tone={n.tone} style={{ fontSize: 9.5 }}>{n.cat}</Kicker>
                <span style={{ fontFamily: th.mono, fontSize: 10, color: th.faint }}>{n.when}</span>
              </div>
            </div>
            <Icon name="chevron" size={15} color={th.faint} stroke={2.2} style={{ flexShrink: 0, alignSelf: 'center' }} />
          </div>
        ))}
      </Card>
      <StandingsStrip />
    </div>
  );
}

function SectionLabel({ children }) {
  const th = useTheme();
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <span style={{ fontFamily: th.display, fontWeight: 700, fontSize: 18, textTransform: 'uppercase', letterSpacing: '0.02em', color: th.ink }}>{children}</span>
      <span style={{ flex: 1, height: 1, background: th.hairline }} />
    </div>
  );
}

// ── News screen shell ─────────────────────────────────────────────────────
function NewsScreen({ layout, onOpenArticle, openArticle, setOpenArticle }) {
  const th = useTheme();
  if (openArticle) return <ArticleView article={openArticle} onBack={() => setOpenArticle(null)} />;
  const filters = ['Top', 'Race', 'Tech', 'Rumour', 'Features'];
  const [filter, setFilter] = React.useState('Top');
  const Layout = layout === 'magazine' ? NewsMagazine : layout === 'headlines' ? NewsHeadlines : NewsFeed;
  return (
    <div style={{ minHeight: '100%', background: 'transparent' }}>
      <TopBar right={
        <button style={iconBtn(th)}><Icon name="search" size={18} color={th.ink} stroke={2} /></button>
      } />
      <ScreenHeader kicker="Live Feed · Season 2026" title="News" />
      <div style={{ display: 'flex', gap: 7, padding: '0 20px 16px', overflowX: 'auto' }}>
        {filters.map(f => {
          const on = f === filter;
          return (
            <button key={f} onClick={() => setFilter(f)} style={{
              flexShrink: 0, border: on ? 'none' : '1px solid ' + th.hairline,
              background: on ? th.accent : 'transparent', color: on ? '#fff' : th.muted,
              borderRadius: th.chip, padding: '7px 14px', cursor: 'pointer',
              fontFamily: th.mono, fontSize: 11, fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase',
            }}>{f}</button>
          );
        })}
      </div>
      <div style={{ padding: '0 20px 130px' }}>
        <Layout onOpen={setOpenArticle} />
      </div>
    </div>
  );
}

Object.assign(window, { NewsScreen, ArticleView });
