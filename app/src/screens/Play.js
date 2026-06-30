// Play.js — Design challenges, motorsport bucket list, race-weekend bingo (sub-screens)
import React from 'react';
import { View, Text, ScrollView, Pressable, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, font, hexA } from '../theme';
import { img } from '../images';
import { CHALLENGES, BUCKET, BINGO } from '../data';
import { BINGO_BOARD } from '../data2';
import { PlaceholderImg, Kicker, Chip, H, Card, Bar, TopBar, ScreenHeader } from '../ui';
import { Sect, Leaderboard } from '../ui2';
import Icon from '../Icon';

// ── Design challenges ─────────────────────────────────────────────────────
function Challenges() {
  const th = useTheme();
  const [feat, ...rest] = CHALLENGES;
  const art = { c1: 'n1', c2: 'n5', c3: 'n2', c4: 'n3', c5: 'n4' };
  return (
    <View style={{ rowGap: 16 }}>
      <Card>
        <PlaceholderImg label={'Brief — ' + feat.title} tone={feat.tone} ratio="16/9" big src={img('news', art[feat.id] || 'n1')}>
          <View style={{ position: 'absolute', top: 12, left: 12, flexDirection: 'row' }}>
            <Chip tone={feat.tone} solid style={{ marginRight: 7 }}>This Week</Chip>
            <Chip style={{ backgroundColor: 'rgba(255,255,255,0.18)', color: '#fff' }}>{feat.level}</Chip>
          </View>
        </PlaceholderImg>
        <View style={{ padding: 16 }}>
          <H size={25} weight={700} lh={1.02}>{feat.title}</H>
          <Text style={{ ...font(th.sans, 440), fontSize: 14.5, lineHeight: 21, color: th.muted, marginTop: 9, marginBottom: 14 }}>{feat.brief}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icon name="sparkle" size={14} color={feat.tone} stroke={2} fill={feat.tone} />
              <Text style={{ ...font(th.mono, 400), fontSize: 11, color: th.faint, letterSpacing: 0.33, textTransform: 'uppercase', marginLeft: 7 }}>{feat.n.toLocaleString()} entries</Text>
            </View>
            <Pressable style={{ backgroundColor: th.accent, borderRadius: th.style === 'crisp' ? 999 : th.chip, paddingVertical: 10, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ ...font(th.sans, 600), fontSize: 13.5, color: '#fff', marginRight: 6 }}>Take part</Text>
              <Icon name="arrow" size={15} color="#fff" stroke={2.2} />
            </Pressable>
          </View>
        </View>
      </Card>

      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={{ ...font(th.display, 700), fontSize: 18, textTransform: 'uppercase', color: th.ink }}>More Briefs</Text>
        <View style={{ flex: 1, height: 1, backgroundColor: th.hairline, marginLeft: 10 }} />
      </View>

      {rest.map(c => (
        <Card key={c.id} pad={15}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ width: 52, height: 52, borderRadius: th.style === 'crisp' ? 16 : th.chip, backgroundColor: hexA(c.tone, 0.09), alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="target" size={26} color={c.tone} stroke={2} />
            </View>
            <View style={{ flex: 1, minWidth: 0, marginHorizontal: 14 }}>
              <View style={{ flexDirection: 'row', marginBottom: 4 }}><Chip tone={c.tone}>{c.level}</Chip></View>
              <H size={19} weight={600} lh={1.04}>{c.title}</H>
            </View>
            <Icon name="chevron" size={17} color={th.faint} stroke={2.2} />
          </View>
        </Card>
      ))}
    </View>
  );
}

// ── Bucket list ───────────────────────────────────────────────────────────
function BucketList() {
  const th = useTheme();
  const [items, setItems] = React.useState(() => BUCKET.map(b => ({ ...b })));
  const done = items.filter(i => i.done).length;
  const pct = Math.round((done / items.length) * 100);
  const toggle = (id) => setItems(prev => prev.map(i => i.id === id ? { ...i, done: !i.done } : i));
  return (
    <View style={{ rowGap: 16 }}>
      <Card pad={18}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 12 }}>
          <View>
            <Kicker tone={th.accent}>Motorsport Bucket List</Kicker>
            <H size={26} weight={700} style={{ marginTop: 6 }}>{done} of {items.length} done</H>
          </View>
          <Text style={{ ...font(th.display, 700), fontSize: 40, color: th.accent, lineHeight: 34 }}>{pct}<Text style={{ fontSize: 18 }}>%</Text></Text>
        </View>
        <Bar pct={pct} />
      </Card>

      <Card pad={[4, 16]}>
        {items.map((it, i) => (
          <Pressable key={it.id} onPress={() => toggle(it.id)} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderTopWidth: i ? 1 : 0, borderTopColor: th.hairline }}>
            <View style={{
              width: 24, height: 24, borderRadius: th.style === 'crisp' ? 999 : 6, marginRight: 13,
              borderWidth: it.done ? 0 : 2, borderColor: th.hairline, backgroundColor: it.done ? th.accent : 'transparent',
              alignItems: 'center', justifyContent: 'center',
            }}>
              {it.done && <Icon name="check" size={15} color="#fff" stroke={3} />}
            </View>
            <Text style={{ ...font(th.sans, 500), fontSize: 15.5, color: it.done ? th.faint : th.ink, textDecorationLine: it.done ? 'line-through' : 'none', flex: 1 }}>{it.text}</Text>
          </Pressable>
        ))}
      </Card>
      <Pressable style={{ borderWidth: 1.5, borderStyle: 'dashed', borderColor: th.hairline, borderRadius: th.radius, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="plus" size={17} color={th.muted} stroke={2.2} />
        <Text style={{ ...font(th.sans, 600), fontSize: 14, color: th.muted, marginLeft: 7 }}>Add your own</Text>
      </Pressable>
    </View>
  );
}

// ── Race-weekend bingo ────────────────────────────────────────────────────
function Bingo() {
  const th = useTheme();
  const [marked, setMarked] = React.useState(() => { const init = Array(25).fill(false); init[12] = true; return init; });
  const toggle = (i) => { if (i === 12) return; setMarked(prev => prev.map((m, idx) => idx === i ? !m : m)); };

  const lines = React.useMemo(() => {
    const L = [];
    for (let r = 0; r < 5; r++) L.push([0, 1, 2, 3, 4].map(c => r * 5 + c));
    for (let c = 0; c < 5; c++) L.push([0, 1, 2, 3, 4].map(r => r * 5 + c));
    L.push([0, 6, 12, 18, 24]); L.push([4, 8, 12, 16, 20]);
    return L;
  }, []);
  const winningCells = new Set();
  let bingos = 0;
  lines.forEach(line => { if (line.every(i => marked[i])) { bingos++; line.forEach(i => winningCells.add(i)); } });
  const count = marked.filter(Boolean).length - 1;

  const gridW = Dimensions.get('window').width - 40; // page padding
  const cell = (gridW - 4 * 6) / 5;

  return (
    <View style={{ rowGap: 16 }}>
      <Card pad={16}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <Kicker tone={th.accent}>Race Weekend Bingo</Kicker>
            <Text style={{ ...font(th.sans, 400), fontSize: 13, color: th.muted, marginTop: 5 }}>Mark a square when it happens on track.</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ ...font(th.display, 700), fontSize: 30, color: bingos ? th.accent : th.ink, lineHeight: 27 }}>{bingos}</Text>
            <Text style={{ ...font(th.mono, 400), fontSize: 9, color: th.muted, letterSpacing: 0.72, textTransform: 'uppercase' }}>Lines</Text>
          </View>
        </View>
      </Card>

      {bingos > 0 && (
        <View style={{ paddingVertical: 12, paddingHorizontal: 16, borderRadius: th.radius, backgroundColor: th.accent, flexDirection: 'row', alignItems: 'center' }}>
          <Icon name="flag" size={20} color="#fff" stroke={2.4} />
          <Text style={{ ...font(th.display, 700), fontSize: 19, color: '#fff', textTransform: 'uppercase', letterSpacing: 0.38, marginLeft: 10 }}>Bingo! {bingos} line{bingos > 1 ? 's' : ''} complete</Text>
        </View>
      )}

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
        {BINGO.map((label, i) => {
          const on = marked[i];
          const win = winningCells.has(i);
          const free = i === 12;
          return (
            <Pressable key={i} onPress={() => toggle(i)} style={{
              width: cell, height: cell, padding: 4, borderRadius: th.style === 'crisp' ? 11 : 4,
              backgroundColor: win ? th.accent : on ? 'rgba(255,255,255,0.10)' : th.surface,
              borderWidth: win ? 0 : 1, borderColor: on ? th.accent : th.hairline,
              alignItems: 'center', justifyContent: 'center',
              transform: [{ scale: on && !win ? 0.97 : 1 }],
            }}>
              <Text style={{
                ...font(free ? th.display : th.sans, free ? 700 : 600),
                fontSize: free ? 11 : 8.4, lineHeight: free ? 12 : 10,
                letterSpacing: free ? 0.44 : 0, textTransform: free ? 'uppercase' : 'none',
                color: win ? '#fff' : on ? th.ink : th.body, textAlign: 'center',
              }}>{free ? 'LIGHTS\nOUT' : label}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ ...font(th.mono, 400), fontSize: 10.5, color: th.faint, letterSpacing: 0.44, textTransform: 'uppercase' }}>{count} / 24 marked</Text>
        <Pressable onPress={() => setMarked(() => { const a = Array(25).fill(false); a[12] = true; return a; })}>
          <Text style={{ ...font(th.mono, 600), fontSize: 10.5, color: th.accent, letterSpacing: 0.44, textTransform: 'uppercase' }}>Reset card</Text>
        </Pressable>
      </View>

      <View style={{ marginTop: 8 }}>
        <Sect right={<Text style={{ ...font(th.mono, 400), fontSize: 10, color: th.faint }}>This weekend</Text>}>Leaderboard</Sect>
      </View>
      <Leaderboard rows={BINGO_BOARD} valueKey="lines" valueSuffix="lines" icon="checkFlag" />
    </View>
  );
}

// ── Standalone wrappers (reached from the You hub) ──────────────────────────
function Shell({ title, kicker, onBack, children }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1 }}>
      <TopBar insetTop={insets.top} onBack={onBack} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
        <ScreenHeader kicker={kicker} title={title} />
        <View style={{ paddingHorizontal: 20 }}>{children}</View>
      </ScrollView>
    </View>
  );
}

export function BingoScreen({ onBack }) { return <Shell title="Bingo" kicker="Race Weekend" onBack={onBack}><Bingo /></Shell>; }
export function BucketScreen({ onBack }) { return <Shell title="Bucket List" kicker="Motorsport Goals" onBack={onBack}><BucketList /></Shell>; }
export function ChallengesScreen({ onBack }) { return <Shell title="Challenges" kicker="Design Briefs" onBack={onBack}><Challenges /></Shell>; }
