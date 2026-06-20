// screen-play.jsx — Design challenges, motorsport bucket list, race-weekend bingo

function PlayScreen() {
  const th = useTheme();
  const [tab, setTab] = React.useState('challenges');
  return (
    <div style={{ minHeight: '100%', background: 'transparent' }}>
      <TopBar />
      <ScreenHeader kicker="For the obsessed" title="Play" />
      <div style={{ padding: '0 20px 16px' }}>
        <SegTabs
          tabs={[{ id: 'challenges', label: 'Challenges' }, { id: 'bucket', label: 'Bucket List' }, { id: 'bingo', label: 'Bingo' }]}
          active={tab} onChange={setTab} />
      </div>
      <div style={{ padding: '0 20px 130px' }}>
        {tab === 'challenges' && <Challenges />}
        {tab === 'bucket' && <BucketList />}
        {tab === 'bingo' && <Bingo />}
      </div>
    </div>
  );
}

// ── Design challenges ─────────────────────────────────────────────────────
function Challenges() {
  const th = useTheme();
  const [feat, ...rest] = window.CHALLENGES;
  // map each challenge to a piece of F1 editorial artwork by mood
  const art = { c1: 'n1', c2: 'n5', c3: 'n2', c4: 'n3', c5: 'n4' };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* featured weekly */}
      <Card onClick={() => {}}>
        <PlaceholderImg label={'Brief — ' + feat.title} tone={feat.tone} ratio="16/9" big src={img('news', art[feat.id] || 'n1')}>
          <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 7 }}>
            <Chip tone={feat.tone} solid>This Week</Chip>
            <Chip style={{ background: 'rgba(255,255,255,0.18)', color: '#fff' }}>{feat.level}</Chip>
          </div>
        </PlaceholderImg>
        <div style={{ padding: 16 }}>
          <H size={25} weight={700} lh={1.02}>{feat.title}</H>
          <p style={{ fontFamily: th.sans, fontSize: 14.5, lineHeight: 1.45, color: th.muted, margin: '9px 0 14px', fontWeight: 440 }}>{feat.brief}</p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontFamily: th.mono, fontSize: 11, color: th.faint, letterSpacing: '0.03em', textTransform: 'uppercase' }}>
              <Icon name="sparkle" size={14} color={feat.tone} stroke={2} fill={feat.tone} /> {feat.n.toLocaleString()} entries
            </div>
            <button style={{
              border: 'none', background: th.accent, color: '#fff', cursor: 'pointer',
              borderRadius: th.style === 'crisp' ? 999 : th.chip, padding: '10px 18px',
              fontFamily: th.sans, fontWeight: 600, fontSize: 13.5, display: 'flex', alignItems: 'center', gap: 6,
            }}>Take part <Icon name="arrow" size={15} color="#fff" stroke={2.2} /></button>
          </div>
        </div>
      </Card>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontFamily: th.display, fontWeight: 700, fontSize: 18, textTransform: 'uppercase', color: th.ink }}>More Briefs</span>
        <span style={{ flex: 1, height: 1, background: th.hairline }} />
      </div>

      {rest.map(c => (
        <Card key={c.id} style={{ padding: 15 }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{
              width: 52, height: 52, borderRadius: th.style === 'crisp' ? 16 : th.chip, flexShrink: 0,
              background: c.tone + '16', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon name="target" size={26} color={c.tone} stroke={2} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', gap: 7, alignItems: 'center', marginBottom: 4 }}>
                <Chip tone={c.tone}>{c.level}</Chip>
              </div>
              <H size={19} weight={600} lh={1.04}>{c.title}</H>
            </div>
            <Icon name="chevron" size={17} color={th.faint} stroke={2.2} style={{ flexShrink: 0 }} />
          </div>
        </Card>
      ))}
    </div>
  );
}

// ── Bucket list ───────────────────────────────────────────────────────────
function BucketList() {
  const th = useTheme();
  const [items, setItems] = React.useState(() => window.BUCKET.map(b => ({ ...b })));
  const done = items.filter(i => i.done).length;
  const pct = Math.round((done / items.length) * 100);
  const toggle = (id) => setItems(prev => prev.map(i => i.id === id ? { ...i, done: !i.done } : i));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Card style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 12 }}>
          <div>
            <Kicker tone={th.accent}>Motorsport Bucket List</Kicker>
            <H size={26} weight={700} style={{ marginTop: 6 }}>{done} of {items.length} done</H>
          </div>
          <span style={{ fontFamily: th.display, fontSize: 40, fontWeight: 700, color: th.accent, lineHeight: 0.85 }}>{pct}<span style={{ fontSize: 18 }}>%</span></span>
        </div>
        <Bar pct={pct} />
      </Card>

      <Card style={{ padding: '4px 16px' }}>
        {items.map((it, i) => (
          <button key={it.id} onClick={() => toggle(it.id)} style={{
            display: 'flex', alignItems: 'center', gap: 13, width: '100%', textAlign: 'left',
            border: 'none', background: 'transparent', cursor: 'pointer',
            padding: '14px 0', borderTop: i ? '1px solid ' + th.hairline : 'none',
          }}>
            <span style={{
              width: 24, height: 24, borderRadius: th.style === 'crisp' ? 999 : 6, flexShrink: 0,
              border: it.done ? 'none' : '2px solid ' + th.hairline,
              background: it.done ? th.accent : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all .2s',
            }}>
              {it.done && <Icon name="check" size={15} color="#fff" stroke={3} />}
            </span>
            <span style={{
              fontFamily: th.sans, fontSize: 15.5, fontWeight: 500,
              color: it.done ? th.faint : th.ink,
              textDecoration: it.done ? 'line-through' : 'none',
            }}>{it.text}</span>
          </button>
        ))}
      </Card>
      <button style={{
        border: '1.5px dashed ' + th.hairline, background: 'transparent', cursor: 'pointer',
        borderRadius: th.radius, padding: '14px', color: th.muted,
        fontFamily: th.sans, fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
      }}><Icon name="plus" size={17} color={th.muted} stroke={2.2} /> Add your own</button>
    </div>
  );
}

// ── Race-weekend bingo ────────────────────────────────────────────────────
function Bingo() {
  const th = useTheme();
  const FREE = 9; // center index in 5x5 -> actually index 12; BINGO[9] is the FREE label
  const [marked, setMarked] = React.useState(() => {
    const init = Array(25).fill(false);
    init[12] = true; // center free
    return init;
  });
  const toggle = (i) => { if (i === 12) return; setMarked(prev => prev.map((m, idx) => idx === i ? !m : m)); };

  // detect winning lines
  const lines = React.useMemo(() => {
    const L = [];
    for (let r = 0; r < 5; r++) L.push([0,1,2,3,4].map(c => r*5+c));
    for (let c = 0; c < 5; c++) L.push([0,1,2,3,4].map(r => r*5+c));
    L.push([0,6,12,18,24]); L.push([4,8,12,16,20]);
    return L;
  }, []);
  const winningCells = new Set();
  let bingos = 0;
  lines.forEach(line => { if (line.every(i => marked[i])) { bingos++; line.forEach(i => winningCells.add(i)); } });
  const count = marked.filter(Boolean).length - 1;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Card style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <Kicker tone={th.accent}>Race Weekend Bingo</Kicker>
            <div style={{ fontFamily: th.sans, fontSize: 13, color: th.muted, marginTop: 5 }}>Mark a square when it happens on track.</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: th.display, fontSize: 30, fontWeight: 700, color: bingos ? th.accent : th.ink, lineHeight: 0.9 }}>{bingos}</div>
            <div style={{ fontFamily: th.mono, fontSize: 9, color: th.muted, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Lines</div>
          </div>
        </div>
      </Card>

      {bingos > 0 && (
        <div style={{
          padding: '12px 16px', borderRadius: th.radius, background: th.accent,
          display: 'flex', alignItems: 'center', gap: 10, animation: 'stampPing .5s ease-out',
        }}>
          <Icon name="flag" size={20} color="#fff" stroke={2.4} />
          <span style={{ fontFamily: th.display, fontWeight: 700, fontSize: 19, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.02em' }}>Bingo! {bingos} line{bingos > 1 ? 's' : ''} complete</span>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
        {window.BINGO.map((label, i) => {
          const on = marked[i];
          const win = winningCells.has(i);
          const free = i === 12;
          return (
            <button key={i} onClick={() => toggle(i)} style={{
              aspectRatio: '1/1', border: 'none', cursor: free ? 'default' : 'pointer', padding: 4,
              borderRadius: th.style === 'crisp' ? 11 : 4,
              background: win ? th.accent : on ? 'rgba(255,255,255,0.10)' : th.surface,
              boxShadow: 'none',
              border: win ? 'none' : on ? '1px solid ' + th.accent : '1px solid ' + th.hairline,
              display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
              transition: 'background .2s, transform .15s, border-color .2s',
              transform: on && !win ? 'scale(0.97)' : 'scale(1)',
            }}>
              <span style={{
                fontFamily: free ? th.display : th.sans,
                fontWeight: free ? 700 : 600,
                fontSize: free ? 11 : 8.4, lineHeight: 1.08,
                letterSpacing: free ? '0.04em' : '0',
                textTransform: free ? 'uppercase' : 'none',
                color: win ? '#fff' : on ? th.ink : th.body,
              }}>{free ? 'LIGHTS\nOUT'.split('\n').map((l, k) => <div key={k}>{l}</div>) : label}</span>
            </button>
          );
        })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: th.mono, fontSize: 10.5, color: th.faint, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
        <span>{count} / 24 marked</span>
        <button onClick={() => setMarked(() => { const a = Array(25).fill(false); a[12] = true; return a; })} style={{
          border: 'none', background: 'transparent', color: th.accent, cursor: 'pointer',
          fontFamily: th.mono, fontSize: 10.5, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase',
        }}>Reset card</button>
      </div>

      <div style={{ marginTop: 8 }}><Sect right={<span style={{ fontFamily: th.mono, fontSize: 10, color: th.faint }}>This weekend</span>}>Leaderboard</Sect></div>
      <Leaderboard rows={window.BINGO_BOARD} valueKey="lines" valueSuffix="lines" icon="checkFlag" />
    </div>
  );
}

// ── Standalone wrappers (reached from the You hub) ──────────────────────────
function screenShell(th, title, kicker, onBack, body) {
  return (
    <div style={{ minHeight: '100%', background: 'transparent' }}>
      <TopBar onBack={onBack} />
      <ScreenHeader kicker={kicker} title={title} />
      <div style={{ padding: '0 20px 130px' }}>{body}</div>
    </div>
  );
}
function BingoScreen({ onBack }) { const th = useTheme(); return screenShell(th, 'Bingo', 'Race Weekend', onBack, <Bingo />); }
function BucketScreen({ onBack }) { const th = useTheme(); return screenShell(th, 'Bucket List', 'Motorsport Goals', onBack, <BucketList />); }
function ChallengesScreen({ onBack }) { const th = useTheme(); return screenShell(th, 'Challenges', 'Design Briefs', onBack, <Challenges />); }

Object.assign(window, { PlayScreen, BingoScreen, BucketScreen, ChallengesScreen });
