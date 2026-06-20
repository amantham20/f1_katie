// app.jsx — PADDOCK shell: 5-tab nav (Feed · News · Race · Kitchen · You) + detail routing + theme + tweaks

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "style": "crisp",
  "homeLayout": "feed",
  "accent": "#FF3B30",
  "displayFont": "'Saira Condensed'",
  "brand": "PADDOCK"
}/*EDITMODE-END*/;

function App() {
  const [tw, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const theme = React.useMemo(() => makeTheme(tw), [tw.style, tw.accent, tw.displayFont, tw.brand]);

  const [tab, setTab] = React.useState('feed');
  const [openArticle, setOpenArticle] = React.useState(null); // news detail
  const [openItem, setOpenItem] = React.useState(null);        // kitchen detail
  const [detail, setDetail] = React.useState(null);            // { kind, data } — feed/race/you sub-screens
  const scrollRef = React.useRef(null);

  React.useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = 0; }, [tab, openArticle, openItem, detail]);

  const switchTab = (id) => {
    if (id === tab) { setOpenArticle(null); setOpenItem(null); setDetail(null); }
    setTab(id);
  };
  const closeDetail = () => setDetail(null);

  const inDetail =
    (tab === 'news' && openArticle) ||
    (tab === 'kitchen' && openItem) ||
    !!detail;

  // detail screens that route across the app (opened from Feed / Race / You)
  function renderDetail() {
    switch (detail.kind) {
      case 'house':      return <HouseScreen house={detail.data} onBack={closeDetail} />;
      case 'track':      return <TrackScreen track={detail.data} onBack={closeDetail} />;
      case 'passport':   return <PassportScreen onBack={closeDetail} />;
      case 'scrapbook':  return <ScrapbookScreen onBack={closeDetail} />;
      case 'bingo':      return <BingoScreen onBack={closeDetail} />;
      case 'bucket':     return <BucketScreen onBack={closeDetail} />;
      case 'challenges': return <ChallengesScreen onBack={closeDetail} />;
      case 'creative':   return <CreativeScreen onBack={closeDetail} />;
      case 'streak':     return <StreakScreen onBack={closeDetail} />;
      default:           return null;
    }
  }

  return (
    <ThemeCtx.Provider value={theme}>
      <IOSDevice dark>
        <div style={{ position: 'relative', height: '100%', background: theme.page }}>
          {/* fixed F1 carbon backdrop behind the scroll */}
          <div style={{
            position: 'absolute', inset: 0, zIndex: 0,
            backgroundImage: 'url(img/bg-paddock.png)', backgroundSize: 'cover', backgroundPosition: 'center top',
          }} />
          <div ref={scrollRef} style={{ position: 'relative', zIndex: 1, height: '100%', overflowY: 'auto', WebkitOverflowScrolling: 'touch' }} className="pk-scroll">
            {detail ? renderDetail() : (
              <>
                {tab === 'feed' && <FeedScreen onOpenHouse={(h) => setDetail({ kind: 'house', data: h })} />}
                {tab === 'news' && <NewsScreen layout={tw.homeLayout} openArticle={openArticle} setOpenArticle={setOpenArticle} />}
                {tab === 'race' && <RaceScreen onOpenTrack={(t) => setDetail({ kind: 'track', data: t })} />}
                {tab === 'kitchen' && <KitchenScreen openItem={openItem} setOpenItem={setOpenItem} />}
                {tab === 'you' && <ProfileScreen onOpenSub={(id) => setDetail({ kind: id })} />}
              </>
            )}
          </div>
          {!inDetail && <TabBar active={tab} onChange={switchTab} />}
        </div>
      </IOSDevice>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Visual style" />
        <TweakRadio label="Style" value={tw.style}
          options={[{ value: 'crisp', label: 'Crisp' }, { value: 'editorial', label: 'Editorial' }, { value: 'telemetry', label: 'Telemetry' }]}
          onChange={(v) => setTweak('style', v)} />
        <TweakColor label="Accent" value={tw.accent}
          options={['#FF3B30', '#2D7DFF', '#16C79A', '#B57BFF', '#F5A524']}
          onChange={(v) => setTweak('accent', v)} />
        <TweakRadio label="Headline font" value={tw.displayFont}
          options={[{ value: "'Saira Condensed'", label: 'Saira' }, { value: "'Oswald'", label: 'Oswald' }, { value: "'Anton'", label: 'Anton' }]}
          onChange={(v) => setTweak('displayFont', v)} />

        <TweakSection label="Home feed" />
        <TweakRadio label="News layout" value={tw.homeLayout}
          options={[{ value: 'feed', label: 'Feed' }, { value: 'magazine', label: 'Grid' }, { value: 'headlines', label: 'List' }]}
          onChange={(v) => { setTweak('homeLayout', v); setTab('news'); setOpenArticle(null); setDetail(null); }} />

        <TweakSection label="Brand" />
        <TweakText label="App name" value={tw.brand} onChange={(v) => setTweak('brand', v)} />
      </TweaksPanel>
    </ThemeCtx.Provider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
