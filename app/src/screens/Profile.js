// Profile.js — "You": editable profile, rank, favourites, badges, prediction stats, hub links
import React from 'react';
import { View, Text, ScrollView, Pressable, Image, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme, font, hexA, glow } from '../theme';
import { img, resolveImg } from '../images';
import { DR, TM } from '../lookups';
import { PROFILE, RANKS, BADGES, STREAK_BOARD } from '../data2';
import { Kicker, H, Card, Bar, TopBar, IconBtn, ScreenHeader, PlaceholderImg } from '../ui';
import { StatTile, Sect, Leaderboard } from '../ui2';
import Icon from '../Icon';

// ── Editable profile photo (image picker, persists in AsyncStorage) ──────────
function EditableAvatar({ size = 96, tone }) {
  const th = useTheme();
  const [uri, setUri] = React.useState(null); // custom picked uri
  React.useEffect(() => {
    AsyncStorage.getItem('pk_avatar').then(v => { if (v) setUri(v); }).catch(() => {});
  }, []);
  const pick = async () => {
    try {
      const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
      if (!res.canceled && res.assets && res.assets[0]) {
        setUri(res.assets[0].uri);
        AsyncStorage.setItem('pk_avatar', res.assets[0].uri).catch(() => {});
      }
    } catch (e) {}
  };
  const source = uri ? { uri } : resolveImg(PROFILE.avatar);
  return (
    <View style={{ width: size, height: size }}>
      <View style={{ width: size, height: size, borderRadius: 999, overflow: 'hidden', borderWidth: 2, borderColor: tone || th.accent, ...glow(tone || th.accent, 18) }}>
        <Image source={source} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
      </View>
      <Pressable onPress={pick} style={{ position: 'absolute', right: -2, bottom: -2, width: 32, height: 32, borderRadius: 999, borderWidth: 2, borderColor: th.page, backgroundColor: th.accent, alignItems: 'center', justifyContent: 'center', ...glow(th.accent, 12) }}>
        <Icon name="edit" size={15} color="#fff" stroke={2.2} />
      </Pressable>
    </View>
  );
}

export default function ProfileScreen({ onOpenSub, onOpenSettings }) {
  const th = useTheme();
  const insets = useSafeAreaInsets();
  const p = PROFILE;
  const drv = DR(p.favDriver); const drvTeam = TM(drv.team);
  const team = TM(p.favTeam);

  // rank from points
  const ranks = RANKS;
  let ri = 0;
  ranks.forEach((r, i) => { if (p.points >= r.at) ri = i; });
  const cur = ranks[ri];
  const next = ranks[Math.min(ranks.length - 1, ri + 1)];
  const span = next.at - cur.at || 1;
  const within = Math.min(100, Math.round((p.points - cur.at) / span * 100));
  const isMax = ri === ranks.length - 1;
  const accuracy = Math.round(p.predictions.correct / p.predictions.made * 100);

  const hubs = [
    { id: 'passport',   label: 'Passport',   icon: 'passport', tone: '#E8341C', sub: 'Stamps & tiers' },
    { id: 'scrapbook',  label: 'Scrapbook',  icon: 'book',     tone: '#1F54FF', sub: 'Your season' },
    { id: 'bingo',      label: 'Bingo',      icon: 'checkFlag',tone: '#C99700', sub: 'Race weekend' },
    { id: 'bucket',     label: 'Bucket List',icon: 'flag',     tone: '#058C4F', sub: 'Lifetime goals' },
    { id: 'challenges', label: 'Challenges', icon: 'target',   tone: '#7A2BFF', sub: 'Design briefs' },
    { id: 'creative',   label: 'My Uploads', icon: 'palette',  tone: '#0AA0B5', sub: 'Creative Hub' },
  ];

  return (
    <View style={{ flex: 1 }}>
      <TopBar insetTop={insets.top} right={
        <View style={{ flexDirection: 'row' }}>
          <IconBtn icon="gear" stroke={1.8} onPress={onOpenSettings} style={{ marginRight: 8 }} />
          <IconBtn icon="share" size={17} />
        </View>
      } />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
        {/* identity */}
        <View style={{ paddingHorizontal: 20, paddingBottom: 18, flexDirection: 'row', alignItems: 'center' }}>
          <EditableAvatar size={92} tone={team.tone} />
          <View style={{ flex: 1, minWidth: 0, marginLeft: 16 }}>
            <H size={30} weight={700} style={{ textTransform: 'uppercase' }}>{p.name}</H>
            <Text style={{ ...font(th.mono, 400), fontSize: 12, color: th.muted, marginTop: 2 }}>{p.handle}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', marginTop: 9, paddingVertical: 5, paddingHorizontal: 11, borderRadius: 999, backgroundColor: hexA(th.accent, 0.14), borderWidth: 1, borderColor: hexA(th.accent, 0.35) }}>
              <Icon name={cur.icon} size={13} color={th.accent} stroke={2.2} fill={cur.icon === 'star' || cur.icon === 'bolt' ? th.accent : 'none'} />
              <Text style={{ ...font(th.display, 700), fontSize: 13, color: th.accent, textTransform: 'uppercase', letterSpacing: 0.26, marginLeft: 6 }}>{cur.name}</Text>
            </View>
          </View>
        </View>

        <View style={{ paddingHorizontal: 20, rowGap: 20 }}>
          {/* rank progress */}
          <Card pad={18}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
              <Kicker tone={th.accent}>Fan Rank</Kicker>
              <Text style={{ ...font(th.mono, 400), fontSize: 11, color: th.muted }}>{p.points.toLocaleString()} pts</Text>
            </View>
            <View style={{ marginBottom: 10 }}>
              <H size={26} weight={700} style={{ textTransform: 'uppercase' }} lh={1}>{cur.name}</H>
            </View>
            <Bar pct={isMax ? 100 : within} />
            {!isMax && <Text style={{ textAlign: 'right', marginTop: 8, ...font(th.mono, 400), fontSize: 10.5, color: th.muted, letterSpacing: 0.3, textTransform: 'uppercase' }}>{(next.at - p.points).toLocaleString()} pts to {next.name}</Text>}
            {/* rank ladder */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 }}>
              {ranks.map((r, i) => (
                <View key={r.name} style={{ alignItems: 'center', flex: 1 }}>
                  <View style={{
                    width: 30, height: 30, borderRadius: 999, alignItems: 'center', justifyContent: 'center',
                    backgroundColor: i <= ri ? th.accent : th.panel, borderWidth: 1, borderColor: i <= ri ? th.accent : th.hairline,
                    ...(i === ri ? glow(th.accent, 12) : null),
                  }}>
                    <Icon name={r.icon} size={15} color={i <= ri ? '#fff' : th.faint} stroke={2.2} fill={(r.icon === 'star' || r.icon === 'bolt') && i <= ri ? '#fff' : 'none'} />
                  </View>
                  <Text style={{ ...font(th.mono, 400), fontSize: 7.5, color: i === ri ? th.ink : th.faint, letterSpacing: 0.15, textTransform: 'uppercase', textAlign: 'center', marginTop: 5 }}>{r.name.split(' ')[0]}</Text>
                </View>
              ))}
            </View>
          </Card>

          {/* favourites */}
          <View style={{ flexDirection: 'row', columnGap: 12 }}>
            <Card style={{ flex: 1 }}>
              <View>
                <PlaceholderImg label="" tone={drvTeam.tone} ratio="16/9" noCaption src={img('house', drv.team)} />
                <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} style={StyleSheet.absoluteFill} />
                <View style={{ position: 'absolute', left: 12, bottom: 10 }}>
                  <Text style={{ ...font(th.mono, 400), fontSize: 8.5, color: 'rgba(255,255,255,0.7)', letterSpacing: 0.68, textTransform: 'uppercase' }}>Fav Driver</Text>
                  <Text style={{ ...font(th.display, 700), fontSize: 18, color: '#fff', textTransform: 'uppercase' }}>{drv.first} {drv.last}</Text>
                </View>
                <Text style={{ position: 'absolute', top: 8, right: 10, ...font(th.display, 700), fontSize: 24, color: '#fff' }}>{drv.num}</Text>
              </View>
            </Card>
            <Card style={{ flex: 1 }}>
              <View>
                <PlaceholderImg label="" tone={team.tone} ratio="16/9" noCaption src={img('house', p.favTeam)} />
                <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} style={StyleSheet.absoluteFill} />
                <View style={{ position: 'absolute', left: 12, bottom: 10 }}>
                  <Text style={{ ...font(th.mono, 400), fontSize: 8.5, color: 'rgba(255,255,255,0.7)', letterSpacing: 0.68, textTransform: 'uppercase' }}>Fav Team</Text>
                  <Text style={{ ...font(th.display, 700), fontSize: 18, color: '#fff', textTransform: 'uppercase' }}>{team.name}</Text>
                </View>
              </View>
            </Card>
          </View>

          {/* prediction stats + streak */}
          <View>
            <Sect>Predictions</Sect>
            <View style={{ flexDirection: 'row', columnGap: 10, marginTop: 12 }}>
              <StatTile value={accuracy + '%'} label="Accuracy" tone={th.accent} icon="target" />
              <StatTile value={p.predictions.correct} label="Correct calls" tone={th.accent} icon="check" />
              <StatTile value={'#' + p.communityRank.toLocaleString()} label="Community" tone={th.accent} icon="users" />
            </View>
            {/* streak banner */}
            <Pressable onPress={() => onOpenSub('streak')} style={{
              marginTop: 12, borderRadius: th.style === 'crisp' ? 16 : th.radius,
              backgroundColor: hexA('#7A2BFF', 0.22), borderWidth: 1, borderColor: hexA('#E8341C', 0.4),
              padding: 16, overflow: 'hidden', ...glow('#E8341C', 16),
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ width: 46, height: 46, borderRadius: 999, backgroundColor: hexA('#E8341C', 0.25), alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="fire" size={26} color="#FF6B45" stroke={2} fill="#FF6B45" />
                </View>
                <View style={{ flex: 1, marginLeft: 14 }}>
                  <Text style={{ ...font(th.mono, 400), fontSize: 9.5, color: th.muted, letterSpacing: 0.76, textTransform: 'uppercase' }}>Prediction Streak</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
                    <Text style={{ ...font(th.display, 700), fontSize: 36, color: th.ink, lineHeight: 36 }}>{p.streak}</Text>
                    <Text style={{ ...font(th.sans, 600), fontSize: 14, color: th.body, marginLeft: 7 }}>in a row</Text>
                  </View>
                </View>
                <View style={{ alignItems: 'flex-end', marginRight: 6 }}>
                  <Text style={{ ...font(th.mono, 400), fontSize: 9.5, color: th.muted, textTransform: 'uppercase' }}>Best</Text>
                  <Text style={{ ...font(th.display, 700), fontSize: 22, color: th.body }}>{p.bestStreak}</Text>
                </View>
                <Icon name="chevron" size={18} color={th.muted} stroke={2.2} />
              </View>
            </Pressable>
          </View>

          {/* badges */}
          <View>
            <Sect right={<Text style={{ ...font(th.mono, 400), fontSize: 10.5, color: th.faint }}>{BADGES.filter(b => b.earned).length}/{BADGES.length}</Text>}>Achievements</Sect>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 }}>
              {BADGES.map(b => (
                <View key={b.id} style={{ width: '25%', alignItems: 'center', opacity: b.earned ? 1 : 0.4, marginBottom: 11, paddingHorizontal: 5.5 }}>
                  <View style={{
                    width: '100%', aspectRatio: 1, borderRadius: th.style === 'crisp' ? 16 : th.chip, alignItems: 'center', justifyContent: 'center',
                    backgroundColor: b.earned ? hexA(b.tone, 0.16) : th.panel, borderWidth: 1, borderColor: b.earned ? hexA(b.tone, 0.5) : th.hairline,
                    ...(b.earned ? glow(b.tone, 12) : null),
                  }}>
                    <Icon name={b.icon} size={24} color={b.earned ? b.tone : th.faint} stroke={2} fill={b.earned && (b.icon === 'star' || b.icon === 'fire' || b.icon === 'medal') ? b.tone : 'none'} />
                  </View>
                  <Text style={{ ...font(th.mono, 400), fontSize: 8, color: b.earned ? th.body : th.faint, letterSpacing: 0.16, textTransform: 'uppercase', marginTop: 6, textAlign: 'center' }}>{b.name}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* hub grid */}
          <View>
            <Sect>Your Stuff</Sect>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 12 }}>
              {hubs.map(hub => (
                <Card key={hub.id} onPress={() => onOpenSub(hub.id)} pad={15} style={{ width: '48.5%', marginBottom: 11 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ width: 44, height: 44, borderRadius: th.style === 'crisp' ? 13 : th.chip, backgroundColor: hexA(hub.tone, 0.16), borderWidth: 1, borderColor: hexA(hub.tone, 0.4), alignItems: 'center', justifyContent: 'center' }}>
                      <Icon name={hub.icon} size={22} color={hub.tone} stroke={2} />
                    </View>
                    <View style={{ flex: 1, minWidth: 0, marginLeft: 12 }}>
                      <Text style={{ ...font(th.display, 700), fontSize: 16, color: th.ink, textTransform: 'uppercase' }}>{hub.label}</Text>
                      <Text style={{ ...font(th.mono, 400), fontSize: 9, color: th.faint, letterSpacing: 0.3, textTransform: 'uppercase', marginTop: 2 }}>{hub.sub}</Text>
                    </View>
                  </View>
                </Card>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// ── Streak leaderboard (sub-screen) ─────────────────────────────────────────
export function StreakScreen({ onBack }) {
  const th = useTheme();
  const insets = useSafeAreaInsets();
  const p = PROFILE;
  return (
    <View style={{ flex: 1 }}>
      <TopBar insetTop={insets.top} onBack={onBack} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
        <ScreenHeader kicker="Predictions" title="Streaks" />
        <View style={{ paddingHorizontal: 20, rowGap: 20 }}>
          <View style={{
            borderRadius: th.style === 'crisp' ? 20 : th.radius, padding: 20, overflow: 'hidden',
            backgroundColor: hexA('#7A2BFF', 0.25), borderWidth: 1, borderColor: hexA('#E8341C', 0.4), ...glow('#E8341C', 20),
          }}>
            <View style={{ position: 'absolute', right: -20, top: -20, opacity: 0.18 }}>
              <Icon name="fire" size={120} color="#FF6B45" fill="#FF6B45" stroke={1.5} />
            </View>
            <Kicker tone="#FF6B45">Your Current Streak</Kicker>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 8 }}>
              <Text style={{ ...font(th.display, 700), fontSize: 64, color: th.ink, lineHeight: 56 }}>{p.streak}</Text>
              <Text style={{ ...font(th.sans, 600), fontSize: 18, color: th.body, marginLeft: 10 }}>correct in a row</Text>
            </View>
            <Text style={{ ...font(th.mono, 400), fontSize: 11, color: th.muted, marginTop: 10, letterSpacing: 0.33 }}>PERSONAL BEST · {p.bestStreak} · KEEP IT ALIVE THIS WEEKEND</Text>
          </View>

          <Text style={{ ...font(th.sans, 400), fontSize: 14, color: th.muted, lineHeight: 21, marginTop: -6 }}>
            Every correct call grows your streak — one wrong prediction resets it. The longest active streaks top the board.
          </Text>

          <View>
            <Sect>Longest Active Streaks</Sect>
            <View style={{ marginTop: 12 }}>
              <Leaderboard rows={STREAK_BOARD} valueKey="streak" icon="fire" />
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
