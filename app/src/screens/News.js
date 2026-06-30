// News.js — News feed (3 layouts) + article detail
import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, font } from '../theme';
import { img } from '../images';
import { DRIVERS, TEAMS, STANDINGS, RACES, NEWS } from '../data';
import { PlaceholderImg, Kicker, Chip, H, Card, TopBar, IconBtn, ScreenHeader } from '../ui';
import Icon from '../Icon';

function teamOf(id) { return TEAMS[DRIVERS.find(d => d.id === id)?.team] || {}; }

// ── Article detail ────────────────────────────────────────────────────────
function ArticleView({ article, onBack }) {
  const th = useTheme();
  const insets = useSafeAreaInsets();
  const a = article;
  return (
    <View style={{ flex: 1 }}>
      <TopBar insetTop={insets.top} onBack={onBack} right={
        <View style={{ flexDirection: 'row' }}>
          <IconBtn icon="bookmark" style={{ marginRight: 8 }} />
          <IconBtn icon="share" size={17} />
        </View>
      } />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Kicker tone={a.tone}>{a.cat}</Kicker>
        <H size={33} weight={700} lh={1.0} style={{ marginTop: 12, marginBottom: 12 }}>{a.title}</H>
        <Text style={{ ...font(th.sans, 450), fontSize: 16.5, lineHeight: 24, color: th.muted, marginBottom: 16 }}>{a.dek}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 18 }}>
          <Text style={{ ...font(th.mono, 500), fontSize: 11, color: th.ink, letterSpacing: 0.33 }}>{a.author.toUpperCase()}</Text>
          <View style={{ width: 3, height: 3, borderRadius: 2, backgroundColor: th.faint, marginHorizontal: 10 }} />
          <Text style={{ ...font(th.mono, 400), fontSize: 11, color: th.faint }}>{a.when}</Text>
          <View style={{ width: 3, height: 3, borderRadius: 2, backgroundColor: th.faint, marginHorizontal: 10 }} />
          <Text style={{ ...font(th.mono, 400), fontSize: 11, color: th.faint }}>{a.read} MIN READ</Text>
        </View>
        <Card style={{ marginBottom: 22 }}>
          <PlaceholderImg label={a.img} tone={a.tone} ratio="16/10" big src={img('news', a.id)} />
        </Card>
        {a.body.map((para, i) => (
          <Text key={i} style={{ ...font(th.sans, 400), fontSize: 17, lineHeight: 27, color: th.body, marginBottom: 18 }}>
            {i === 0 ? <Text style={{ ...font(th.display, 700), fontSize: 30, color: a.tone }}>{para.charAt(0)}</Text> : null}
            {i === 0 ? para.slice(1) : para}
          </Text>
        ))}
        <View style={{ height: 1, backgroundColor: th.hairline, marginTop: 8, marginBottom: 18 }} />
        <Text style={{ ...font(th.mono, 400), fontSize: 11, color: th.faint, letterSpacing: 0.44, textTransform: 'uppercase' }}>More from {a.cat}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 14 }}>
          {NEWS.filter(n => n.id !== a.id).slice(0, 3).map(n => (
            <View key={n.id} style={{ width: 168, marginRight: 12 }}>
              <Card style={{ marginBottom: 8 }}><PlaceholderImg label={n.kicker} tone={n.tone} height={92} src={img('news', n.id)} /></Card>
              <H size={17} weight={600} lh={1.05}>{n.title}</H>
            </View>
          ))}
        </ScrollView>
      </ScrollView>
    </View>
  );
}

// ── Mini standings widget ─────────────────────────────────────────────────
function StandingsStrip() {
  const th = useTheme();
  const top = STANDINGS.slice(0, 3);
  const lead = top[0].pts - top[1].pts;
  return (
    <Card pad={16}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <Kicker tone={th.accent}>Drivers' Championship</Kicker>
        <Text style={{ ...font(th.mono, 400), fontSize: 10.5, color: th.faint }}>R7 / 14</Text>
      </View>
      {top.map((s, i) => {
        const d = DRIVERS.find(x => x.id === s.id); const tm = TEAMS[d.team];
        return (
          <View key={s.id} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderTopWidth: i ? 1 : 0, borderTopColor: th.hairline }}>
            <Text style={{ ...font(th.display, 700), fontSize: 22, color: th.ink, width: 18 }}>{i + 1}</Text>
            <View style={{ width: 4, height: 26, backgroundColor: tm.tone, borderRadius: 2, marginHorizontal: 11 }} />
            <View style={{ flex: 1 }}>
              <Text style={{ ...font(th.sans, 600), fontSize: 15, color: th.ink }}>{d.first} {d.last}</Text>
              <Text style={{ ...font(th.mono, 400), fontSize: 10, color: th.faint, letterSpacing: 0.4, textTransform: 'uppercase' }}>{tm.name} · {d.code}</Text>
            </View>
            <Text style={{ ...font(th.mono, 600), fontSize: 15, color: th.ink }}>{s.pts}</Text>
          </View>
        );
      })}
      <Text style={{ ...font(th.mono, 400), fontSize: 10.5, color: th.muted, letterSpacing: 0.3, marginTop: 4 }}>+{lead} PTS LEAD AT THE TOP</Text>
    </Card>
  );
}

// ── Next race countdown ───────────────────────────────────────────────────
function NextRace() {
  const th = useTheme();
  const r = RACES.find(x => x.next) || RACES[7];
  return (
    <Card pad={16}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={{ fontSize: 34, marginRight: 14 }}>{r.flag}</Text>
        <View style={{ flex: 1 }}>
          <Kicker tone={th.accent}>Round {r.round} · Up Next</Kicker>
          <H size={24} weight={700} style={{ marginTop: 4 }}>{r.city} GP</H>
          <Text style={{ ...font(th.mono, 400), fontSize: 11, color: th.faint, marginTop: 3, letterSpacing: 0.44, textTransform: 'uppercase' }}>{r.country} · {r.date}</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={{ ...font(th.display, 700), fontSize: 40, color: th.accent, lineHeight: 36 }}>3</Text>
          <Text style={{ ...font(th.mono, 400), fontSize: 9.5, color: th.muted, letterSpacing: 0.76, textTransform: 'uppercase' }}>Days</Text>
        </View>
      </View>
    </Card>
  );
}

// ── Story rows for different layouts ──────────────────────────────────────
function LeadCard({ n, onOpen }) {
  const th = useTheme();
  return (
    <Card onPress={() => onOpen(n)}>
      <PlaceholderImg label={n.img} tone={n.tone} ratio="16/10" big src={img('news', n.id)}>
        <View style={{ position: 'absolute', top: 12, left: 12 }}>
          <Chip tone={n.tone} solid>{n.cat}</Chip>
        </View>
      </PlaceholderImg>
      <View style={{ padding: 16 }}>
        <H size={26} weight={700} lh={1.02}>{n.title}</H>
        <Text style={{ ...font(th.sans, 440), fontSize: 14.5, lineHeight: 20, color: th.muted, marginTop: 8 }}>{n.dek}</Text>
        <View style={{ flexDirection: 'row', marginTop: 12 }}>
          <Text style={{ ...font(th.mono, 400), fontSize: 10.5, color: th.ink, textTransform: 'uppercase', letterSpacing: 0.3 }}>{n.author}</Text>
          <Text style={{ ...font(th.mono, 400), fontSize: 10.5, color: th.faint, textTransform: 'uppercase' }}> · {n.when} · {n.read} min</Text>
        </View>
      </View>
    </Card>
  );
}

function StoryRow({ n, onOpen }) {
  const th = useTheme();
  return (
    <Pressable onPress={() => onOpen(n)} style={{ flexDirection: 'row', paddingVertical: 2 }}>
      <View style={{ flex: 1, marginRight: 13 }}>
        <Kicker tone={n.tone}>{n.cat}</Kicker>
        <H size={19} weight={600} lh={1.08} style={{ marginTop: 6 }}>{n.title}</H>
        <View style={{ flexDirection: 'row', marginTop: 8 }}>
          <Text style={{ ...font(th.mono, 400), fontSize: 10, color: th.faint, letterSpacing: 0.3, textTransform: 'uppercase' }}>{n.when} · {n.read} min read</Text>
        </View>
      </View>
      <Card style={{ width: 104 }}><PlaceholderImg label={n.kicker} tone={n.tone} height={92} src={img('news', n.id)} /></Card>
    </Pressable>
  );
}

function SectionLabel({ children }) {
  const th = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Text style={{ ...font(th.display, 700), fontSize: 18, textTransform: 'uppercase', letterSpacing: 0.36, color: th.ink }}>{children}</Text>
      <View style={{ flex: 1, height: 1, backgroundColor: th.hairline, marginLeft: 10 }} />
    </View>
  );
}

function NewsFeed({ onOpen }) {
  const th = useTheme();
  const [lead, ...rest] = NEWS;
  return (
    <View style={{ rowGap: 18 }}>
      <NextRace />
      <LeadCard n={lead} onOpen={onOpen} />
      <StandingsStrip />
      <SectionLabel>Latest</SectionLabel>
      <View style={{ rowGap: 18 }}>
        {rest.map((n, i) => (
          <View key={n.id} style={{ rowGap: 18 }}>
            <StoryRow n={n} onOpen={onOpen} />
            {i < rest.length - 1 && <View style={{ height: 1, backgroundColor: th.hairline }} />}
          </View>
        ))}
      </View>
    </View>
  );
}

function NewsMagazine({ onOpen }) {
  const th = useTheme();
  const [lead, ...rest] = NEWS;
  return (
    <View style={{ rowGap: 18 }}>
      <LeadCard n={lead} onOpen={onOpen} />
      <NextRace />
      <SectionLabel>The Grid</SectionLabel>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        {rest.map((n) => (
          <Card key={n.id} onPress={() => onOpen(n)} style={{ width: '48.5%', marginBottom: 13 }}>
            <PlaceholderImg label={n.kicker} tone={n.tone} ratio="4/3" src={img('news', n.id)} />
            <View style={{ padding: 12 }}>
              <Kicker tone={n.tone}>{n.cat}</Kicker>
              <H size={17} weight={600} lh={1.06} style={{ marginTop: 6 }}>{n.title}</H>
              <Text style={{ ...font(th.mono, 400), fontSize: 9.5, color: th.faint, letterSpacing: 0.3, textTransform: 'uppercase', marginTop: 8 }}>{n.when} · {n.read} min</Text>
            </View>
          </Card>
        ))}
      </View>
      <StandingsStrip />
    </View>
  );
}

function NewsHeadlines({ onOpen }) {
  const th = useTheme();
  return (
    <View style={{ rowGap: 16 }}>
      <NextRace />
      <Card pad={[4, 16]}>
        {NEWS.map((n, i) => (
          <Pressable key={n.id} onPress={() => onOpen(n)} style={{ flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 15, borderTopWidth: i ? 1 : 0, borderTopColor: th.hairline }}>
            <Text style={{ ...font(th.mono, 600), fontSize: 12, color: n.tone, width: 22 }}>{String(i + 1).padStart(2, '0')}</Text>
            <View style={{ flex: 1, marginHorizontal: 14 }}>
              <H size={20} weight={600} lh={1.05}>{n.title}</H>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
                <Kicker tone={n.tone} fontSize={9.5}>{n.cat}</Kicker>
                <Text style={{ ...font(th.mono, 400), fontSize: 10, color: th.faint, marginLeft: 8 }}>{n.when}</Text>
              </View>
            </View>
            <Icon name="chevron" size={15} color={th.faint} stroke={2.2} style={{ alignSelf: 'center' }} />
          </Pressable>
        ))}
      </Card>
      <StandingsStrip />
    </View>
  );
}

// ── News screen shell ─────────────────────────────────────────────────────
export default function NewsScreen({ layout, openArticle, setOpenArticle }) {
  const th = useTheme();
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = React.useState('Top');
  if (openArticle) return <ArticleView article={openArticle} onBack={() => setOpenArticle(null)} />;
  const filters = ['Top', 'Race', 'Tech', 'Rumour', 'Features'];
  const Layout = layout === 'magazine' ? NewsMagazine : layout === 'headlines' ? NewsHeadlines : NewsFeed;
  return (
    <View style={{ flex: 1 }}>
      <TopBar insetTop={insets.top} right={<IconBtn icon="search" />} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
        <ScreenHeader kicker="Live Feed · Season 2026" title="News" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 16 }}>
          {filters.map(f => {
            const on = f === filter;
            return (
              <Pressable key={f} onPress={() => setFilter(f)} style={{
                borderWidth: on ? 0 : 1, borderColor: th.hairline, backgroundColor: on ? th.accent : 'transparent',
                borderRadius: th.chip, paddingVertical: 7, paddingHorizontal: 14, marginRight: 7,
              }}>
                <Text style={{ ...font(th.mono, 500), fontSize: 11, color: on ? '#fff' : th.muted, letterSpacing: 0.44, textTransform: 'uppercase' }}>{f}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
        <View style={{ paddingHorizontal: 20 }}>
          <Layout onOpen={setOpenArticle} />
        </View>
      </ScrollView>
    </View>
  );
}
