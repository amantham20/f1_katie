// Feed.js — community Home feed + Team Houses
import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, font, lightenHex, hexA, glow } from '../theme';
import { img } from '../images';
import { TM } from '../lookups';
import { DRIVERS, TEAMS } from '../data';
import { FEED, HOUSES, HOUSE_POLLS, PROFILE } from '../data2';
import { PlaceholderImg, Kicker, Chip, H, Card, TopBar, IconBtn, ScreenHeader } from '../ui';
import { Avatar, EngageBar, PollWidget, StatTile, Sect, FEED_KIND } from '../ui2';
import Icon from '../Icon';

// ── A single feed post card ─────────────────────────────────────────────────
export function FeedPost({ post }) {
  const th = useTheme();
  const tm = TM(post.team);
  const kind = FEED_KIND[post.kind] || FEED_KIND.photo;
  return (
    <Card pad={15}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Avatar name={post.author} size={42} tone={tm.tone} ring />
        <View style={{ flex: 1, minWidth: 0, marginLeft: 11 }}>
          <Text style={{ ...font(th.sans, 600), fontSize: 14.5, color: th.ink }}>{post.author}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 1 }}>
            <Text style={{ ...font(th.mono, 400), fontSize: 10.5, color: th.faint }}>{post.handle}</Text>
            <View style={{ width: 8, height: 2, backgroundColor: tm.tone, borderRadius: 2, marginHorizontal: 7 }} />
            <Text style={{ ...font(th.mono, 400), fontSize: 10.5, color: lightenHex(tm.tone, 0.2) }}>{tm.name}</Text>
            <Text style={{ ...font(th.mono, 400), fontSize: 10.5, color: th.faint }}> · {post.when}</Text>
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 5, paddingHorizontal: 9, borderRadius: th.chip, backgroundColor: hexA(th.accent, 0.12) }}>
          <Icon name={kind.icon} size={12} color={th.accent} stroke={2.2} fill={post.kind === 'prediction' || post.kind === 'meme' ? th.accent : 'none'} />
          <Text style={{ ...font(th.mono, 600), fontSize: 9.5, color: th.accent, letterSpacing: 0.38, textTransform: 'uppercase', marginLeft: 5 }}>{kind.label}</Text>
        </View>
      </View>

      <Text style={{ ...font(th.sans, 440), fontSize: 15, lineHeight: 22, color: th.body, marginTop: 12 }}>{post.text}</Text>

      {post.img && (
        <View style={{ marginTop: 12, borderRadius: th.style === 'crisp' ? 14 : th.chip, overflow: 'hidden' }}>
          <PlaceholderImg label="" tone={tm.tone} ratio="16/10" noCaption src={post.img} />
        </View>
      )}

      {post.pred && (
        <View style={{ marginTop: 12, flexDirection: 'row' }}>
          {Object.entries(post.pred).map(([k, v], idx) => (
            <View key={k} style={{ flex: 1, backgroundColor: th.panel, borderWidth: 1, borderColor: th.hairline, borderRadius: th.style === 'crisp' ? 11 : th.chip, paddingVertical: 9, paddingHorizontal: 10, marginLeft: idx ? 8 : 0 }}>
              <Text style={{ ...font(th.mono, 400), fontSize: 8.5, color: th.faint, letterSpacing: 0.68, textTransform: 'uppercase' }}>{k}</Text>
              <Text style={{ ...font(th.display, 700), fontSize: 17, color: th.ink, marginTop: 2 }}>{v}</Text>
            </View>
          ))}
        </View>
      )}

      <EngageBar likes={post.likes} comments={post.comments} tone={tm.tone} />
    </Card>
  );
}

// ── Houses strip (horizontal) ───────────────────────────────────────────────
function HousesStrip({ onOpenHouse }) {
  const th = useTheme();
  return (
    <View>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 11, paddingHorizontal: 20 }}>
        <Kicker tone={th.accent}>Team Houses</Kicker>
        <Text style={{ ...font(th.mono, 400), fontSize: 10, color: th.faint, letterSpacing: 0.4, textTransform: 'uppercase' }}>Season race · R8</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20 }}>
        {HOUSES.map(h => (
          <Pressable key={h.id} onPress={() => onOpenHouse(h)} style={{ width: 150, marginRight: 11, borderRadius: th.style === 'crisp' ? 16 : th.chip, overflow: 'hidden', backgroundColor: th.surface, ...th.card }}>
            <View style={{ height: 70 }}>
              <PlaceholderImg label="" tone={h.tone} height={70} noCaption src={img('house', h.id)} />
              <View style={{ position: 'absolute', top: 8, left: 8, width: 22, height: 22, borderRadius: 6, backgroundColor: hexA('#000', 0.5), alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ ...font(th.display, 700), fontSize: 12, color: '#fff' }}>{h.rank}</Text>
              </View>
            </View>
            <View style={{ paddingVertical: 10, paddingHorizontal: 12 }}>
              <Text style={{ ...font(th.display, 700), fontSize: 16, color: th.ink, textTransform: 'uppercase' }}>{h.name.replace(' House', '')}</Text>
              <Text style={{ ...font(th.mono, 400), fontSize: 10, color: lightenHex(h.tone, 0.2), marginTop: 3 }}>{(h.members / 1000).toFixed(1)}k fans</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

// ── Feed screen ─────────────────────────────────────────────────────────────
export default function FeedScreen({ onOpenHouse }) {
  const th = useTheme();
  const insets = useSafeAreaInsets();
  const kinds = ['All', 'Photos', 'Predictions', 'Memes', 'DIY', 'Discussion'];
  const [filter, setFilter] = React.useState('All');
  const mapK = { Photos: 'photo', Predictions: 'prediction', Memes: 'meme', DIY: 'diy', Discussion: 'discussion' };
  const posts = filter === 'All' ? FEED : FEED.filter(p => p.kind === mapK[filter]);
  return (
    <View style={{ flex: 1 }}>
      <TopBar insetTop={insets.top} right={
        <View style={{ flexDirection: 'row' }}>
          <IconBtn icon="search" style={{ marginRight: 8 }} />
          <IconBtn icon="plus" color="#fff" size={19} stroke={2.4} style={{ backgroundColor: th.accent, borderWidth: 0, ...glow(th.accent, 14) }} />
        </View>
      } />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
        <ScreenHeader kicker="The Paddock · Community" title="Feed" />
        <View style={{ paddingBottom: 18 }}>
          <HousesStrip onOpenHouse={onOpenHouse} />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 16 }}>
          {kinds.map(f => {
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
        <View style={{ paddingHorizontal: 20, rowGap: 14 }}>
          {posts.map(p => <FeedPost key={p.id} post={p} />)}
        </View>
      </ScrollView>
    </View>
  );
}

// ── Team House detail ───────────────────────────────────────────────────────
export function HouseScreen({ house, onBack }) {
  const th = useTheme();
  const insets = useSafeAreaInsets();
  const h = house;
  const drivers = DRIVERS.filter(d => d.team === h.id);
  const posts = FEED.filter(p => p.team === h.id);
  const [joined, setJoined] = React.useState(h.id === PROFILE.favTeam);
  return (
    <View style={{ flex: 1 }}>
      <TopBar insetTop={insets.top} onBack={onBack} right={<Chip tone={h.tone}>Rank #{h.rank}</Chip>} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 130 }}>
        {/* banner */}
        <View style={{ borderRadius: th.style === 'crisp' ? 20 : th.radius, overflow: 'hidden', ...glow(h.tone, 26) }}>
          <PlaceholderImg label="" tone={h.tone} ratio="21/9" noCaption src={img('house', h.id)} />
          <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} locations={[0.4, 1]} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} />
          <View style={{ position: 'absolute', left: 16, bottom: 14, right: 16 }}>
            <H size={30} weight={700} style={{ color: '#fff', textTransform: 'uppercase' }}>{h.name}</H>
            <Text style={{ ...font(th.mono, 400), fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 2 }}>{h.members.toLocaleString()} members · {h.posts.toLocaleString()} posts</Text>
          </View>
        </View>

        {/* season points + join */}
        <View style={{ flexDirection: 'row', marginTop: 14, columnGap: 10 }}>
          <StatTile value={h.points.toLocaleString()} label="Season points" tone={h.tone} icon="bolt" glowing />
          <StatTile value={'#' + h.rank} label="House standing" tone={h.tone} icon="trophy" />
        </View>

        <Pressable onPress={() => setJoined(v => !v)} style={{
          marginTop: 12, borderWidth: joined ? 1 : 0, borderColor: th.hairline,
          backgroundColor: joined ? 'transparent' : h.tone,
          borderRadius: th.style === 'crisp' ? 999 : th.chip, paddingVertical: 13,
          alignItems: 'center', justifyContent: 'center', flexDirection: 'row',
          ...(joined ? null : glow(h.tone, 16)),
        }}>
          <Text style={{ ...font(th.sans, 700), fontSize: 15, color: joined ? th.ink : '#fff' }}>{joined ? 'Joined — earning points for the House' : 'Join this House'}</Text>
          {!joined && <Icon name="arrow" size={16} color="#fff" stroke={2.4} style={{ marginLeft: 8 }} />}
        </Pressable>

        {/* drivers */}
        <View style={{ marginTop: 22 }}><Sect>Drivers</Sect></View>
        <View style={{ flexDirection: 'row', marginTop: 12, columnGap: 10 }}>
          {drivers.map(d => (
            <Card key={d.id} pad={14} style={{ flex: 1 }}>
              <View style={{ alignItems: 'center' }}>
                <Avatar name={d.first + ' ' + d.last} size={46} tone={h.tone} ring />
                <Text style={{ ...font(th.display, 700), fontSize: 30, color: h.tone, lineHeight: 30, marginTop: 8 }}>{d.num}</Text>
                <Text style={{ ...font(th.sans, 600), fontSize: 13.5, color: th.ink, marginTop: 2 }}>{d.first} {d.last}</Text>
                <Text style={{ ...font(th.mono, 400), fontSize: 9.5, color: th.faint, marginTop: 2 }}>{d.code} · {d.nat}</Text>
              </View>
            </Card>
          ))}
        </View>

        {/* poll */}
        <View style={{ marginTop: 22 }}><Sect>House Poll</Sect></View>
        <Card pad={16} style={{ marginTop: 12 }}>
          <PollWidget poll={HOUSE_POLLS[0]} tone={h.tone} />
        </Card>

        {/* rumours / posts */}
        <View style={{ marginTop: 22 }}><Sect>House Wall</Sect></View>
        <View style={{ marginTop: 12, rowGap: 14 }}>
          {(posts.length ? posts : FEED.slice(0, 2)).map(p => <FeedPost key={p.id} post={p} />)}
        </View>
      </ScrollView>
    </View>
  );
}
