// screen-kitchen.jsx — Drinks & mocktails + recipes, with detail view

function DrinkDetail({ item, onBack }) {
  const th = useTheme();
  const d = item;
  return (
    <div style={{ minHeight: '100%', background: 'transparent' }}>
      <div style={{ position: 'relative' }}>
        <PlaceholderImg label={'Styled pour — ' + d.name} tone={d.tone} height={300} big src={img('drink', d.id)} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, transparent 40%, rgba(0,0,0,0.05) 100%)' }} />
        <div style={{ position: 'absolute', top: 56, left: 18, right: 18, display: 'flex', justifyContent: 'space-between' }}>
          <button onClick={onBack} style={{ ...glassBtn(), }}><Icon name="back" size={20} color="#fff" stroke={2.4} /></button>
          <button style={glassBtn()}><Icon name="bookmark" size={18} color="#fff" stroke={2} /></button>
        </div>
      </div>
      <div style={{ padding: '0 20px 40px', marginTop: -26, position: 'relative' }}>
        <Card style={{ padding: 18 }}>
          <div style={{ display: 'flex', gap: 7, marginBottom: 10 }}>
            <Chip tone={d.tone} solid>{d.tag}</Chip>
            <Chip>{d.kick}</Chip>
            <Chip>{d.time}</Chip>
          </div>
          <H size={30} weight={700} lh={1.0}>{d.name}</H>
          <p style={{ fontFamily: th.sans, fontSize: 15.5, lineHeight: 1.45, color: th.muted, margin: '10px 0 0', fontWeight: 440 }}>{d.blurb}</p>
        </Card>

        <RaceTie text={d.tie} tone={d.tone} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 18 }}>
          <Stat label="Serve in" value={d.glass.split(',')[0]} />
          <Stat label="Effort" value={d.time} />
        </div>

        <SubHead>Ingredients</SubHead>
        <Card style={{ padding: '6px 16px' }}>
          {d.ingredients.map((ing, i) => (
            <label key={i} style={ingRow(th, i)}>
              <span style={tick(th, d.tone)} />
              <span style={{ fontFamily: th.sans, fontSize: 15, color: th.body }}>{ing}</span>
            </label>
          ))}
        </Card>

        <SubHead>Method</SubHead>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {d.steps.map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: 13 }}>
              <span style={stepNum(th, d.tone)}>{i + 1}</span>
              <span style={{ fontFamily: th.sans, fontSize: 15.5, lineHeight: 1.45, color: th.body, paddingTop: 4 }}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RecipeDetail({ item, onBack }) {
  const th = useTheme();
  const r = item;
  return (
    <div style={{ minHeight: '100%', background: 'transparent' }}>
      <div style={{ position: 'relative' }}>
        <PlaceholderImg label={'Finished plate — ' + r.name} tone={r.tone} height={300} big src={img('recipe', r.id)} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, transparent 45%)' }} />
        <div style={{ position: 'absolute', top: 56, left: 18, right: 18, display: 'flex', justifyContent: 'space-between' }}>
          <button onClick={onBack} style={glassBtn()}><Icon name="back" size={20} color="#fff" stroke={2.4} /></button>
          <button style={glassBtn()}><Icon name="share" size={17} color="#fff" stroke={2} /></button>
        </div>
      </div>
      <div style={{ padding: '0 20px 40px', marginTop: -26, position: 'relative' }}>
        <Card style={{ padding: 18 }}>
          <Kicker tone={r.tone}>{r.cuisine} · Themed Bake</Kicker>
          <H size={30} weight={700} lh={1.0} style={{ marginTop: 8 }}>{r.name}</H>
          <p style={{ fontFamily: th.sans, fontSize: 15.5, lineHeight: 1.45, color: th.muted, margin: '10px 0 0', fontWeight: 440 }}>{r.blurb}</p>
        </Card>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginTop: 16 }}>
          <Stat label="Time" value={r.time.split('+')[0]} />
          <Stat label="Level" value={r.level} />
          <Stat label="Serves" value={String(r.serves)} />
        </div>

        <RaceTie text={r.tie} tone={r.tone} />

        <SubHead>Ingredients</SubHead>
        <Card style={{ padding: '6px 16px' }}>
          {r.ingredients.map((ing, i) => (
            <label key={i} style={ingRow(th, i)}>
              <span style={tick(th, r.tone)} />
              <span style={{ fontFamily: th.sans, fontSize: 15, color: th.body }}>{ing}</span>
            </label>
          ))}
        </Card>

        <SubHead>Method</SubHead>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {r.steps.map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: 13 }}>
              <span style={stepNum(th, r.tone)}>{i + 1}</span>
              <span style={{ fontFamily: th.sans, fontSize: 15.5, lineHeight: 1.45, color: th.body, paddingTop: 4 }}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RaceTie({ text, tone }) {
  const th = useTheme();
  return (
    <div style={{
      marginTop: 16, padding: '13px 15px', borderRadius: th.radius,
      background: th.style === 'crisp' ? tone + '12' : th.panel,
      border: th.style === 'editorial' ? '1px solid ' + th.hairline : 'none',
      display: 'flex', gap: 11, alignItems: 'flex-start',
    }}>
      <Icon name="flag" size={18} color={tone} stroke={2.2} style={{ flexShrink: 0, marginTop: 1 }} />
      <div>
        <div style={{ fontFamily: th.mono, fontSize: 9.5, color: tone, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 3 }}>Race tie-in</div>
        <div style={{ fontFamily: th.sans, fontSize: 13.5, lineHeight: 1.4, color: th.body, fontStyle: 'italic' }}>{text}</div>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  const th = useTheme();
  return (
    <div style={{ padding: '11px 13px', borderRadius: th.style === 'crisp' ? 14 : th.chip, background: th.surface, border: '1px solid ' + th.hairline }}>
      <div style={{ fontFamily: th.mono, fontSize: 9, color: th.faint, letterSpacing: '0.07em', textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontFamily: th.display, fontSize: 19, fontWeight: 600, color: th.ink, marginTop: 3, lineHeight: 1 }}>{value}</div>
    </div>
  );
}

function SubHead({ children }) {
  const th = useTheme();
  return <div style={{ fontFamily: th.display, fontWeight: 700, fontSize: 18, textTransform: 'uppercase', letterSpacing: '0.02em', color: th.ink, margin: '22px 0 11px' }}>{children}</div>;
}

function glassBtn() {
  return {
    width: 40, height: 40, borderRadius: 999, border: 'none', cursor: 'pointer', padding: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: 'rgba(0,0,0,0.28)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
  };
}
function ingRow(th, i) {
  return { display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0', borderTop: i ? '1px solid ' + th.hairline : 'none', cursor: 'pointer' };
}
function tick(th, tone) {
  return { width: 18, height: 18, borderRadius: th.style === 'crisp' ? 999 : 4, border: '2px solid ' + tone, flexShrink: 0 };
}
function stepNum(th, tone) {
  return {
    width: 28, height: 28, borderRadius: th.style === 'crisp' ? 999 : 6, background: tone, color: '#fff',
    fontFamily: th.display, fontWeight: 700, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  };
}

// ── Kitchen listing ───────────────────────────────────────────────────────
function FeatureHero({ item, onOpen }) {
  const th = useTheme();
  return (
    <Card onClick={() => onOpen(item)}>
      <PlaceholderImg label={'Hero pour — ' + item.name} tone={item.tone} ratio="16/10" big noCaption src={img('drink', item.id)}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.1) 42%, transparent 70%)' }} />
        <div style={{ position: 'absolute', left: 16, right: 16, bottom: 14 }}>
          <Chip tone={item.tone} solid style={{ marginBottom: 9 }}>Editor's Pick</Chip>
          <H size={28} weight={700} lh={1.0} style={{ color: '#fff' }}>{item.name}</H>
          <div style={{ fontFamily: th.mono, fontSize: 11, color: 'rgba(255,255,255,0.85)', marginTop: 6, letterSpacing: '0.03em', textTransform: 'uppercase' }}>{item.tag} · {item.time}</div>
        </div>
      </PlaceholderImg>
    </Card>
  );
}

function DrinkCard({ item, onOpen }) {
  const th = useTheme();
  return (
    <Card onClick={() => onOpen(item)}>
      <PlaceholderImg label={item.name} tone={item.tone} ratio="1/1" src={img('drink', item.id)} />
      <div style={{ padding: 12 }}>
        <Chip tone={item.tone}>{item.tag}</Chip>
        <H size={18} weight={600} lh={1.05} style={{ marginTop: 8 }}>{item.name}</H>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, fontFamily: th.mono, fontSize: 10, color: th.faint, letterSpacing: '0.03em', textTransform: 'uppercase' }}>
          <Icon name="timer" size={13} color={th.faint} stroke={2} /> {item.time}
        </div>
      </div>
    </Card>
  );
}

function RecipeRow({ item, onOpen }) {
  const th = useTheme();
  return (
    <div onClick={() => onOpen(item)} style={{ display: 'flex', gap: 13, cursor: 'pointer' }}>
      <Card style={{ width: 96, flexShrink: 0 }}><PlaceholderImg label={item.cuisine} tone={item.tone} ratio="1/1" src={img('recipe', item.id)} /></Card>
      <div style={{ flex: 1, minWidth: 0 }}>
        <Kicker tone={item.tone}>{item.cuisine}</Kicker>
        <H size={19} weight={600} lh={1.05} style={{ marginTop: 6 }}>{item.name}</H>
        <div style={{ display: 'flex', gap: 12, marginTop: 8, fontFamily: th.mono, fontSize: 10, color: th.faint, letterSpacing: '0.03em', textTransform: 'uppercase' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icon name="timer" size={12} color={th.faint} stroke={2} />{item.time.split('+')[0]}</span>
          <span>{item.level}</span>
          <span>Serves {item.serves}</span>
        </div>
      </div>
    </div>
  );
}

function KitchenScreen({ openItem, setOpenItem }) {
  const th = useTheme();
  const [tab, setTab] = React.useState('drinks');
  if (openItem) {
    return openItem._kind === 'recipe'
      ? <RecipeDetail item={openItem} onBack={() => setOpenItem(null)} />
      : <DrinkDetail item={openItem} onBack={() => setOpenItem(null)} />;
  }
  const openDrink = (d) => setOpenItem({ ...d, _kind: 'drink' });
  const openRecipe = (r) => setOpenItem({ ...r, _kind: 'recipe' });
  const [hero, ...drinks] = window.DRINKS;
  return (
    <div style={{ minHeight: '100%', background: 'transparent' }}>
      <TopBar />
      <ScreenHeader kicker="Drinks · Bakes · Race-day eats" title="Kitchen" />
      <div style={{ padding: '0 20px 14px' }}>
        <SegTabs tabs={[{ id: 'drinks', label: 'Drinks' }, { id: 'recipes', label: 'Bake & Cook' }, { id: 'creative', label: 'Creative' }]} active={tab} onChange={setTab} />
      </div>
      <div style={{ padding: '0 20px 130px' }}>
        {tab === 'creative' ? <CreativeHub /> : tab === 'drinks' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <FeatureHero item={hero} onOpen={openDrink} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 13 }}>
              {drinks.map(d => <DrinkCard key={d.id} item={d} onOpen={openDrink} />)}
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {window.RECIPES.map((r, i) => (
                <React.Fragment key={r.id}>
                  <RecipeRow item={r} onOpen={openRecipe} />
                  {i < window.RECIPES.length - 1 && <div style={{ height: 1, background: th.hairline }} />}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { KitchenScreen, CreativeHub, CreativeScreen });

// ── Creative Hub: fan-uploaded liveries, artwork, food, cocktails, LEGO, crafts ──
function CreativeHub() {
  const th = useTheme();
  const [cat, setCat] = React.useState('all');
  const items = cat === 'all' ? window.CREATIVE : window.CREATIVE.filter(c => c.cat === cat);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* upload CTA */}
      <div style={{
        borderRadius: th.style === 'crisp' ? 18 : th.radius, padding: 16, display: 'flex', alignItems: 'center', gap: 13,
        background: 'linear-gradient(120deg, ' + hexA(th.accent, 0.18) + ', ' + hexA('#7A2BFF', 0.14) + ')',
        border: '1px solid ' + hexA(th.accent, 0.4), boxShadow: glow(th.accent, 14),
      }}>
        <div style={{ width: 46, height: 46, borderRadius: 999, background: th.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: glow(th.accent, 12) }}>
          <Icon name="upload" size={22} color="#fff" stroke={2.2} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: th.display, fontWeight: 700, fontSize: 18, color: th.ink, textTransform: 'uppercase' }}>Share your build</div>
          <div style={{ fontFamily: th.sans, fontSize: 12.5, color: th.muted, marginTop: 1 }}>Liveries, art, bakes, cocktails, LEGO & crafts</div>
        </div>
        <Icon name="chevron" size={18} color={th.muted} stroke={2.2} />
      </div>

      {/* category chips */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', margin: '0 -20px', padding: '0 20px 2px' }}>
        {[{ id: 'all', label: 'All', icon: 'grid', tone: th.accent }, ...window.CREATIVE_CATS].map(c => {
          const on = c.id === cat;
          return (
            <button key={c.id} onClick={() => setCat(c.id)} style={{
              flexShrink: 0, display: 'flex', alignItems: 'center', gap: 6,
              border: on ? 'none' : '1px solid ' + th.hairline, background: on ? c.tone : 'transparent',
              color: on ? '#fff' : th.muted, borderRadius: th.chip, padding: '8px 13px', cursor: 'pointer',
              boxShadow: on ? glow(c.tone, 12) : 'none',
            }}>
              <Icon name={c.icon} size={14} color={on ? '#fff' : c.tone} stroke={2.2} fill={c.icon === 'sparkle' && on ? '#fff' : 'none'} />
              <span style={{ fontFamily: th.mono, fontSize: 11, fontWeight: 600, letterSpacing: '0.03em', textTransform: 'uppercase' }}>{c.label}</span>
            </button>
          );
        })}
      </div>

      {/* gallery */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 13 }}>
        {items.map(c => (
          <Card key={c.id} style={{ padding: 0 }}>
            <div style={{ position: 'relative' }}>
              <PlaceholderImg label="" tone={c.tone} ratio="1/1" noCaption src={c.img} />
              <div style={{ position: 'absolute', top: 8, left: 8 }}><Chip tone={c.tone} solid>{window.CREATIVE_CATS.find(k => k.id === c.cat)?.label || c.cat}</Chip></div>
            </div>
            <div style={{ padding: 12 }}>
              <H size={16} weight={600} lh={1.08}>{c.title}</H>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 9 }}>
                <span style={{ fontFamily: th.mono, fontSize: 10, color: th.faint }}>{c.author}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: c.tone }}>
                  <Icon name="heart" size={13} color={c.tone} fill={c.tone} stroke={2} />
                  <span style={{ fontFamily: th.mono, fontSize: 10.5, fontWeight: 600 }}>{c.likes.toLocaleString()}</span>
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// wrapper with back button, for the profile "My Uploads" route
function CreativeScreen({ onBack }) {
  const th = useTheme();
  return (
    <div style={{ minHeight: '100%', background: 'transparent' }}>
      <TopBar onBack={onBack} />
      <ScreenHeader kicker="Fan Creations" title="Creative" />
      <div style={{ padding: '0 20px 130px' }}><CreativeHub /></div>
    </div>
  );
}
