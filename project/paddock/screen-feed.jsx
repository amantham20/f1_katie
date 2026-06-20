// screen-feed.jsx — community Home feed + Team Houses

// ── A single feed post card ─────────────────────────────────────────────────
function FeedPost({ post }) {
  const th = useTheme();
  const tm = TM(post.team);
  const kind = FEED_KIND[post.kind] || FEED_KIND.photo;
  return (
    <Card style={{ padding: 15 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
        <Avatar name={post.author} size={42} tone={tm.tone} ring />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: th.sans, fontWeight: 600, fontSize: 14.5, color: th.ink }}>{post.author}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontFamily: th.mono, fontSize: 10.5, color: th.faint }}>
            <span>{post.handle}</span>
            <span style={{ width: 8, height: 2, background: tm.tone, borderRadius: 2 }} />
            <span style={{ color: lightenHex(tm.tone, 0.2) }}>{tm.name}</span>
            <span>· {post.when}</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '5px 9px', borderRadius: th.chip, background: hexA(th.accent, 0.12) }}>
          <Icon name={kind.icon} size={12} color={th.accent} stroke={2.2} fill={post.kind === 'prediction' || post.kind === 'meme' ? th.accent : 'none'} />
          <span style={{ fontFamily: th.mono, fontSize: 9.5, fontWeight: 600, color: th.accent, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{kind.label}</span>
        </div>
      </div>

      <p style={{ fontFamily: th.sans, fontSize: 15, lineHeight: 1.45, color: th.body, margin: '12px 0 0', fontWeight: 440 }}>{post.text}</p>

      {post.img && (
        <div style={{ marginTop: 12, borderRadius: th.style === 'crisp' ? 14 : th.chip, overflow: 'hidden', position: 'relative' }}>
          <PlaceholderImg label="" tone={tm.tone} ratio="16/10" noCaption src={post.img} />
        </div>
      )}

      {post.pred && (
        <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
          {Object.entries(post.pred).map(([k, v]) => (
            <div key={k} style={{ flex: 1, background: th.panel, border: '1px solid ' + th.hairline, borderRadius: th.style === 'crisp' ? 11 : th.chip, padding: '9px 10px' }}>
              <div style={{ fontFamily: th.mono, fontSize: 8.5, color: th.faint, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{k}</div>
              <div style={{ fontFamily: th.display, fontWeight: 700, fontSize: 17, color: th.ink, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>
      )}

      <EngageBar likes={post.likes} comments={post.comments} tone={tm.tone} />
    </Card>
  );
}

// ── Houses strip (horizontal) ───────────────────────────────────────────────
function HousesStrip({ onOpenHouse }) {
  const th = useTheme();
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 11 }}>
        <Kicker tone={th.accent}>Team Houses</Kicker>
        <span style={{ fontFamily: th.mono, fontSize: 10, color: th.faint, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Season race · R8</span>
      </div>
      <div style={{ display: 'flex', gap: 11, overflowX: 'auto', paddingBottom: 4, margin: '0 -20px', padding: '0 20px 4px' }}>
        {window.HOUSES.map(h => (
          <button key={h.id} onClick={() => onOpenHouse(h)} style={{
            flexShrink: 0, width: 150, border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left',
            borderRadius: th.style === 'crisp' ? 16 : th.chip, overflow: 'hidden', background: th.surface,
            boxShadow: th.card, position: 'relative',
          }}>
            <div style={{ position: 'relative', height: 70 }}>
              <PlaceholderImg label="" tone={h.tone} height={70} noCaption src={img('house', h.id)} />
              <div style={{ position: 'absolute', top: 8, left: 8, width: 22, height: 22, borderRadius: 6, background: hexA('#000', 0.5), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: th.display, fontWeight: 700, fontSize: 12, color: '#fff' }}>{h.rank}</div>
            </div>
            <div style={{ padding: '10px 12px' }}>
              <div style={{ fontFamily: th.display, fontWeight: 700, fontSize: 16, color: th.ink, textTransform: 'uppercase' }}>{h.name.replace(' House', '')}</div>
              <div style={{ fontFamily: th.mono, fontSize: 10, color: lightenHex(h.tone, 0.2), marginTop: 3 }}>{(h.members / 1000).toFixed(1)}k fans</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Feed screen ─────────────────────────────────────────────────────────────
function FeedScreen({ onOpenHouse }) {
  const th = useTheme();
  const kinds = ['All', 'Photos', 'Predictions', 'Memes', 'DIY', 'Discussion'];
  const [filter, setFilter] = React.useState('All');
  const mapK = { Photos: 'photo', Predictions: 'prediction', Memes: 'meme', DIY: 'diy', Discussion: 'discussion' };
  const posts = filter === 'All' ? window.FEED : window.FEED.filter(p => p.kind === mapK[filter]);
  return (
    <div style={{ minHeight: '100%', background: 'transparent' }}>
      <TopBar right={
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={iconBtn(th)}><Icon name="search" size={18} color={th.ink} stroke={2} /></button>
          <button style={{ ...iconBtn(th), background: th.accent, border: 'none', boxShadow: glow(th.accent, 14) }}><Icon name="plus" size={19} color="#fff" stroke={2.4} /></button>
        </div>
      } />
      <ScreenHeader kicker="The Paddock · Community" title="Feed" />

      <div style={{ padding: '0 20px 18px' }}>
        <HousesStrip onOpenHouse={onOpenHouse} />
      </div>

      <div style={{ display: 'flex', gap: 7, padding: '0 20px 16px', overflowX: 'auto' }}>
        {kinds.map(f => {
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

      <div style={{ padding: '0 20px 130px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {posts.map(p => <FeedPost key={p.id} post={p} />)}
      </div>
    </div>
  );
}

// ── Team House detail ───────────────────────────────────────────────────────
function HouseScreen({ house, onBack }) {
  const th = useTheme();
  const h = house;
  const drivers = window.DRIVERS.filter(d => d.team === h.id);
  const posts = window.FEED.filter(p => p.team === h.id);
  const [joined, setJoined] = React.useState(h.id === window.PROFILE.favTeam);
  return (
    <div style={{ minHeight: '100%', background: 'transparent' }}>
      <TopBar onBack={onBack} right={<Chip tone={h.tone}>Rank #{h.rank}</Chip>} />
      <div style={{ padding: '0 20px 130px' }}>
        {/* banner */}
        <div style={{ borderRadius: th.style === 'crisp' ? 20 : th.radius, overflow: 'hidden', position: 'relative', boxShadow: glow(h.tone, 26) }}>
          <PlaceholderImg label="" tone={h.tone} ratio="21/9" noCaption src={img('house', h.id)} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent 60%)' }} />
          <div style={{ position: 'absolute', left: 16, bottom: 14, right: 16 }}>
            <H size={30} weight={700} style={{ color: '#fff', textTransform: 'uppercase' }}>{h.name}</H>
            <div style={{ fontFamily: th.mono, fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 2 }}>{h.members.toLocaleString()} members · {h.posts.toLocaleString()} posts</div>
          </div>
        </div>

        {/* season points + join */}
        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <StatTile value={h.points.toLocaleString()} label="Season points" tone={h.tone} icon="bolt" glowing />
          <StatTile value={'#' + h.rank} label="House standing" tone={h.tone} icon="trophy" />
        </div>

        <button onClick={() => setJoined(v => !v)} style={{
          width: '100%', marginTop: 12, border: joined ? '1px solid ' + th.hairline : 'none',
          background: joined ? 'transparent' : h.tone, color: joined ? th.ink : '#fff', cursor: 'pointer',
          borderRadius: th.style === 'crisp' ? 999 : th.chip, padding: '13px', fontFamily: th.sans, fontWeight: 700, fontSize: 15,
          boxShadow: joined ? 'none' : glow(h.tone, 16), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          {joined ? 'Joined — earning points for the House' : 'Join this House'}
          {!joined && <Icon name="arrow" size={16} color="#fff" stroke={2.4} />}
        </button>

        {/* drivers */}
        <div style={{ marginTop: 22 }}><Sect>Drivers</Sect></div>
        <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
          {drivers.map(d => (
            <Card key={d.id} style={{ flex: 1, padding: 14, textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'center' }}><Avatar name={d.first + ' ' + d.last} size={46} tone={h.tone} ring /></div>
              <div style={{ fontFamily: th.display, fontWeight: 700, fontSize: 30, color: h.tone, lineHeight: 1, marginTop: 8 }}>{d.num}</div>
              <div style={{ fontFamily: th.sans, fontWeight: 600, fontSize: 13.5, color: th.ink, marginTop: 2 }}>{d.first} {d.last}</div>
              <div style={{ fontFamily: th.mono, fontSize: 9.5, color: th.faint, marginTop: 2 }}>{d.code} · {d.nat}</div>
            </Card>
          ))}
        </div>

        {/* poll */}
        <div style={{ marginTop: 22 }}><Sect>House Poll</Sect></div>
        <Card style={{ padding: 16, marginTop: 12 }}>
          <PollWidget poll={window.HOUSE_POLLS[0]} tone={h.tone} />
        </Card>

        {/* rumours / posts */}
        <div style={{ marginTop: 22 }}><Sect>House Wall</Sect></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 12 }}>
          {(posts.length ? posts : window.FEED.slice(0, 2)).map(p => <FeedPost key={p.id} post={p} />)}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { FeedScreen, HouseScreen });
