// Race.js — Race Weekend Hub + Track Explorer + track detail
import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, font, hexA, glow } from '../theme';
import { img } from '../images';
import { TM } from '../lookups';
import { FEED } from '../data2';
import { RACE_HUB, TRACKS, TRACK_TIPS } from '../data2';
import { PlaceholderImg, Kicker, Chip, H, Card, SegTabs, Bar, TopBar, ScreenHeader } from '../ui';
import { Avatar, PollWidget, StatTile, Sect } from '../ui2';
import Icon from '../Icon';

// ── Race Weekend Hub ────────────────────────────────────────────────────────
function WeekendHub() {
  const th = useTheme();
  const r = RACE_HUB;
  return (
    <View style={{ rowGap: 18 }}>
      {/* hero */}
      <View style={{ borderRadius: th.style === 'crisp' ? 22 : th.radius, overflow: 'hidden', ...glow(th.accent, 24) }}>
        <PlaceholderImg label="" tone={th.accent} ratio="16/9" noCaption src={img('track', 'monza')}>
          <LinearGradient colors={['transparent', 'rgba(6,7,10,0.2)', 'rgba(6,7,10,0.92)']} locations={[0.4, 0.6, 0.92]} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} />
        </PlaceholderImg>
        <View style={{ position: 'absolute', left: 18, right: 18, bottom: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ fontSize: 30, marginRight: 10 }}>{r.flag}</Text>
            <Kicker tone={th.accent}>Round {r.round} · This Weekend</Kicker>
          </View>
          <H size={34} weight={700} style={{ color: '#fff', textTransform: 'uppercase', marginTop: 6 }}>{r.city} GP</H>
          <Text style={{ ...font(th.mono, 400), fontSize: 11, color: 'rgba(255,255,255,0.75)', marginTop: 3 }}>{r.circuit}</Text>
        </View>
        <View style={{ position: 'absolute', top: 14, right: 14, alignItems: 'flex-end', backgroundColor: hexA('#000', 0.4), borderRadius: 12, paddingVertical: 8, paddingHorizontal: 12 }}>
          <Text style={{ ...font(th.display, 700), fontSize: 30, color: th.accent, lineHeight: 26 }}>3</Text>
          <Text style={{ ...font(th.mono, 400), fontSize: 8.5, color: 'rgba(255,255,255,0.7)', letterSpacing: 0.68, textTransform: 'uppercase' }}>Days to lights</Text>
        </View>
      </View>

      {/* schedule */}
      <View>
        <Sect>Schedule</Sect>
        <Card pad={[4, 16]} style={{ marginTop: 12 }}>
          {r.sessions.map((s, i) => (
            <View key={s.id} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 13, borderTopWidth: i ? 1 : 0, borderTopColor: th.hairline }}>
              <View style={{ width: 38, alignItems: 'center' }}>
                <Text style={{ ...font(th.mono, 400), fontSize: 10, color: th.faint, textTransform: 'uppercase' }}>{s.day}</Text>
                <Text style={{ ...font(th.display, 700), fontSize: 16, color: s.done ? th.faint : th.ink }}>{s.time}</Text>
              </View>
              <View style={{ width: 3, height: 30, borderRadius: 2, marginHorizontal: 13, backgroundColor: s.hot ? th.accent : s.done ? th.faint : th.hairline, ...(s.hot ? glow(th.accent, 10) : null) }} />
              <View style={{ flex: 1 }}>
                <Text style={{ ...font(th.sans, 600), fontSize: 15, color: s.done ? th.muted : th.ink }}>{s.label}</Text>
              </View>
              {s.done ? <Chip>Done</Chip> : s.hot ? <Chip solid>Key</Chip> : <Icon name="clock" size={16} color={th.faint} stroke={2} />}
            </View>
          ))}
        </Card>
      </View>

      {/* weather */}
      <View>
        <Sect>Weather</Sect>
        <View style={{ flexDirection: 'row', columnGap: 10, marginTop: 12 }}>
          {r.weather.map(w => (
            <Card key={w.day} pad={14} style={{ flex: 1 }}>
              <View style={{ alignItems: 'center' }}>
                <Text style={{ ...font(th.mono, 400), fontSize: 10, color: th.faint, letterSpacing: 0.6, textTransform: 'uppercase' }}>{w.day}</Text>
                <View style={{ marginVertical: 8 }}><Icon name={w.icon} size={26} color={w.icon === 'sun' ? '#F5A524' : th.muted} stroke={2} /></View>
                <Text style={{ ...font(th.display, 700), fontSize: 24, color: th.ink }}>{w.temp}°</Text>
                <Text style={{ ...font(th.mono, 400), fontSize: 9.5, color: w.rain > 50 ? th.accent : th.muted, marginTop: 3 }}>{w.rain}% rain</Text>
              </View>
            </Card>
          ))}
        </View>
      </View>

      {/* predictions / polls */}
      <View>
        <Sect>Fan Polls</Sect>
        <View style={{ rowGap: 12, marginTop: 12 }}>
          {r.polls.map(p => <Card key={p.id} pad={16}><PollWidget poll={p} /></Card>)}
        </View>
      </View>

      {/* community chat preview */}
      <View>
        <Sect>Weekend Chat</Sect>
        <Card pad={16} style={{ marginTop: 12 }}>
          <View style={{ rowGap: 12 }}>
            {FEED.slice(0, 2).map(p => (
              <View key={p.id} style={{ flexDirection: 'row' }}>
                <Avatar name={p.author} size={32} tone={TM(p.team).tone} />
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={{ ...font(th.mono, 400), fontSize: 10.5, color: th.faint }}>{p.handle} · {p.when}</Text>
                  <Text style={{ ...font(th.sans, 400), fontSize: 13.5, color: th.body, marginTop: 2, lineHeight: 18 }}>{p.text}</Text>
                </View>
              </View>
            ))}
          </View>
          <Pressable style={{ marginTop: 14, borderWidth: 1, borderColor: th.hairline, backgroundColor: th.panel, borderRadius: th.style === 'crisp' ? 999 : th.chip, paddingVertical: 11, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="comment" size={16} color={th.accent} stroke={2} />
            <Text style={{ ...font(th.sans, 600), fontSize: 14, color: th.ink, marginLeft: 7 }}>Join the weekend chat</Text>
          </Pressable>
        </Card>
      </View>
    </View>
  );
}

// ── Track Explorer ──────────────────────────────────────────────────────────
function TrackExplorer({ onOpenTrack }) {
  const th = useTheme();
  const visited = TRACKS.filter(t => t.visited).length;
  return (
    <View style={{ rowGap: 16 }}>
      <Card pad={18}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 12 }}>
          <View>
            <Kicker tone={th.accent}>Circuits Checked In</Kicker>
            <H size={26} weight={700} style={{ marginTop: 6 }}>{visited} of {TRACKS.length} tracks</H>
          </View>
          <Icon name="map" size={30} color={th.accent} stroke={2} />
        </View>
        <Bar pct={Math.round(visited / TRACKS.length * 100)} />
      </Card>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        {TRACKS.map(t => (
          <Card key={t.id} onPress={() => onOpenTrack(t)} style={{ width: '48.5%', marginBottom: 13 }}>
            <View>
              <PlaceholderImg label="" tone={th.accent} ratio="4/3" noCaption src={img('track', t.art)} />
              {t.visited && <View style={{ position: 'absolute', top: 8, right: 8, width: 24, height: 24, borderRadius: 999, backgroundColor: th.accent, alignItems: 'center', justifyContent: 'center', ...glow(th.accent, 10) }}><Icon name="check" size={14} color="#fff" stroke={3} /></View>}
              {t.night && <View style={{ position: 'absolute', top: 8, left: 8 }}><Chip tone="#0AA0B5" solid>Night</Chip></View>}
            </View>
            <View style={{ paddingTop: 11, paddingHorizontal: 13, paddingBottom: 13 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ fontSize: 15, marginRight: 7 }}>{t.flag}</Text>
                <H size={18} weight={700} style={{ textTransform: 'uppercase' }}>{t.name}</H>
              </View>
              <View style={{ flexDirection: 'row', marginTop: 7, alignItems: 'center' }}>
                <Icon name="camera" size={11} color={th.faint} stroke={2} />
                <Text style={{ ...font(th.mono, 400), fontSize: 9.5, color: th.faint, letterSpacing: 0.3, textTransform: 'uppercase', marginLeft: 4 }}>{t.photos}</Text>
                <Icon name="location" size={11} color={th.faint} stroke={2} style={{ marginLeft: 12 }} />
                <Text style={{ ...font(th.mono, 400), fontSize: 9.5, color: th.faint, letterSpacing: 0.3, textTransform: 'uppercase', marginLeft: 4 }}>{t.tips}</Text>
              </View>
            </View>
          </Card>
        ))}
      </View>
    </View>
  );
}

export default function RaceScreen({ onOpenTrack }) {
  const th = useTheme();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = React.useState('hub');
  return (
    <View style={{ flex: 1 }}>
      <TopBar insetTop={insets.top} right={<Text style={{ ...font(th.mono, 400), fontSize: 11, color: th.muted, letterSpacing: 0.44 }}>R{RACE_HUB.round} / 14</Text>} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
        <ScreenHeader kicker="Grand Prix Weekend" title="Race" />
        <View style={{ paddingHorizontal: 20, paddingBottom: 16 }}>
          <SegTabs tabs={[{ id: 'hub', label: 'Weekend Hub' }, { id: 'tracks', label: 'Track Explorer' }]} active={tab} onChange={setTab} />
        </View>
        <View style={{ paddingHorizontal: 20 }}>
          {tab === 'hub' ? <WeekendHub /> : <TrackExplorer onOpenTrack={onOpenTrack} />}
        </View>
      </ScrollView>
    </View>
  );
}

// ── Track detail ────────────────────────────────────────────────────────────
export function TrackScreen({ track, onBack }) {
  const th = useTheme();
  const insets = useSafeAreaInsets();
  const t = track;
  const [checked, setChecked] = React.useState(t.visited);
  const tips = TRACK_TIPS.filter(x => x.track === t.id);
  return (
    <View style={{ flex: 1 }}>
      <TopBar insetTop={insets.top} onBack={onBack} right={<Text style={{ fontSize: 22 }}>{t.flag}</Text>} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 130 }}>
        <View style={{ borderRadius: th.style === 'crisp' ? 20 : th.radius, overflow: 'hidden', ...glow(t.night ? '#0AA0B5' : th.accent, 24) }}>
          <PlaceholderImg label="" tone={th.accent} ratio="16/11" noCaption src={img('track', t.art)} />
        </View>
        <View style={{ marginTop: 16 }}>
          <Kicker tone={t.night ? '#0AA0B5' : th.accent}>{t.country}{t.night ? ' · Night Race' : ''}</Kicker>
          <H size={40} weight={700} style={{ textTransform: 'uppercase', marginTop: 6 }}>{t.name}</H>
        </View>

        <View style={{ flexDirection: 'row', columnGap: 10, marginTop: 14 }}>
          <StatTile value={t.len} label="Lap length" tone={th.accent} icon="map" />
          <StatTile value={t.laps} label="Race laps" tone={th.accent} icon="flag" />
          <StatTile value={t.photos} label="Fan photos" tone={th.accent} icon="camera" />
        </View>

        {/* check-in (earns a stamp) */}
        <Pressable onPress={() => setChecked(true)} disabled={checked} style={{
          marginTop: 14, backgroundColor: checked ? th.panel : th.accent,
          borderRadius: th.style === 'crisp' ? 999 : th.chip, paddingVertical: 14,
          flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
          ...(checked ? null : glow(th.accent, 18)),
        }}>
          <Icon name={checked ? 'check' : 'location'} size={18} color={checked ? th.accent : '#fff'} stroke={checked ? 3 : 2.2} />
          <Text style={{ ...font(th.sans, 700), fontSize: 15, color: checked ? th.ink : '#fff', marginLeft: 9 }}>{checked ? 'Checked in — stamp collected' : 'Check in & collect stamp'}</Text>
        </Pressable>

        {/* photos */}
        <View style={{ marginTop: 22 }}>
          <Sect right={
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icon name="upload" size={13} color={th.accent} stroke={2.2} />
              <Text style={{ ...font(th.mono, 600), fontSize: 10.5, color: th.accent, letterSpacing: 0.44, textTransform: 'uppercase', marginLeft: 4 }}>Add</Text>
            </View>
          }>Photos</Sect>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 12 }}>
          {['feed-grandstand', 'feed-garage', 'feed-fans', 'feed-podium'].map((p, i) => (
            <View key={i} style={{ width: 130, marginRight: 9, borderRadius: th.style === 'crisp' ? 12 : th.chip, overflow: 'hidden' }}>
              <PlaceholderImg label="" tone={th.accent} ratio="3/4" noCaption src={p} />
            </View>
          ))}
        </ScrollView>

        {/* tips */}
        <View style={{ marginTop: 22 }}><Sect>Fan Tips</Sect></View>
        <View style={{ marginTop: 12, rowGap: 11 }}>
          {(tips.length ? tips : TRACK_TIPS).map(tip => (
            <Card key={tip.id} pad={14}>
              <View style={{ flexDirection: 'row' }}>
                <Avatar name={tip.author.replace('@', '')} size={34} tone={th.accent} />
                <View style={{ flex: 1, marginLeft: 11 }}>
                  <Text style={{ ...font(th.mono, 400), fontSize: 10.5, color: th.faint }}>{tip.author}</Text>
                  <Text style={{ ...font(th.sans, 400), fontSize: 14, color: th.body, marginTop: 3, lineHeight: 20 }}>{tip.text}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
                    <Icon name="heart" size={14} color={th.muted} stroke={2} />
                    <Text style={{ ...font(th.mono, 400), fontSize: 11, color: th.muted, marginLeft: 6 }}>{tip.likes}</Text>
                  </View>
                </View>
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
