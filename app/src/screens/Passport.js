// Passport.js — Fan passport: collect stamps, earn tiers
import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, font, hexA } from '../theme';
import { PASSPORT } from '../data';
import { Kicker, H, TopBar, ScreenHeader } from '../ui';
import Icon from '../Icon';

function Stamp({ s, tone, onCollect, pulsing }) {
  const th = useTheme();
  const earned = s.earned;
  return (
    <Pressable onPress={onCollect} disabled={earned} style={{ width: '31.5%', aspectRatio: 1, marginBottom: 11 }}>
      <View style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: th.style === 'crisp' ? 16 : th.chip,
        borderWidth: 2, borderStyle: earned ? 'solid' : 'dashed', borderColor: earned ? tone : th.hairline,
        backgroundColor: earned ? hexA(tone, 0.08) : th.surface,
        alignItems: 'center', justifyContent: 'center', opacity: earned ? 1 : 0.85,
        transform: [{ scale: pulsing ? 1.06 : 1 }],
      }}>
        <View style={{ width: 38, height: 38, borderRadius: 999, borderWidth: 1.5, borderColor: earned ? tone : th.faint, alignItems: 'center', justifyContent: 'center', marginBottom: 5 }}>
          {earned
            ? <Text style={{ ...font(th.display, 700), fontSize: 14, color: tone, textTransform: 'uppercase' }}>{s.meta}</Text>
            : <Icon name="plus" size={18} color={th.faint} stroke={2.2} />}
        </View>
        <Text style={{ ...font(th.sans, 600), fontSize: 11.5, color: earned ? th.ink : th.faint, textAlign: 'center', paddingHorizontal: 4 }}>{s.name}</Text>
        {earned && <Text style={{ ...font(th.mono, 400), fontSize: 8, color: tone, letterSpacing: 0.4, textTransform: 'uppercase', marginTop: 2 }}>{s.when}</Text>}
      </View>
    </Pressable>
  );
}

export default function PassportScreen({ onBack }) {
  const th = useTheme();
  const insets = useSafeAreaInsets();
  const [groups, setGroups] = React.useState(() =>
    PASSPORT.groups.map(g => ({ ...g, stamps: g.stamps.map(s => ({ ...s })) }))
  );
  const [justEarned, setJustEarned] = React.useState(null);

  const all = groups.flatMap(g => g.stamps);
  const earned = all.filter(s => s.earned).length;
  const total = all.length;
  const pct = Math.round((earned / total) * 100);
  const tiers = PASSPORT.tiers;
  const tierIdx = Math.min(tiers.length - 1, Math.floor((earned / total) * tiers.length));
  const tier = tiers[tierIdx];
  const nextTierAt = Math.ceil(((tierIdx + 1) / tiers.length) * total);

  function collect(gid, sid) {
    setGroups(prev => prev.map(g => g.id !== gid ? g : {
      ...g, stamps: g.stamps.map(s => s.id === sid ? { ...s, earned: true, when: s.when || 'Just now' } : s)
    }));
    setJustEarned(sid);
    setTimeout(() => setJustEarned(null), 400);
  }

  return (
    <View style={{ flex: 1 }}>
      <TopBar insetTop={insets.top} onBack={onBack} right={<Text style={{ ...font(th.mono, 400), fontSize: 11, color: th.muted, letterSpacing: 0.44 }}>ID · 0079</Text>} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
        <ScreenHeader kicker="Member since 2024" title="Passport" />

        {/* hero passport card */}
        <View style={{ paddingHorizontal: 20, paddingBottom: 18 }}>
          <View style={{ borderRadius: th.style === 'crisp' ? 22 : th.radius, overflow: 'hidden' }}>
            <LinearGradient colors={['#1A1C20', '#25282E']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} />
            <View style={{ position: 'absolute', top: -30, right: -20, width: 150, height: 150, borderRadius: 999, backgroundColor: th.accent, opacity: 0.16 }} />
            <View style={{ padding: 20 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <View>
                  <Text style={{ ...font(th.mono, 400), fontSize: 9.5, color: 'rgba(255,255,255,0.55)', letterSpacing: 1.14, textTransform: 'uppercase' }}>Fan Passport</Text>
                  <Text style={{ ...font(th.display, 700), fontSize: 30, color: '#fff', textTransform: 'uppercase', letterSpacing: 0.3, marginTop: 2 }}>{tier}</Text>
                </View>
                <View style={{ width: 44, height: 44, borderRadius: 999, backgroundColor: th.accent, alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="trophy" size={24} color="#fff" stroke={2} />
                </View>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 18 }}>
                <Text style={{ ...font(th.display, 700), fontSize: 44, color: '#fff', lineHeight: 40 }}>{earned}</Text>
                <Text style={{ ...font(th.mono, 400), fontSize: 13, color: 'rgba(255,255,255,0.55)', marginLeft: 8 }}>/ {total} stamps</Text>
              </View>
              <View style={{ marginTop: 12 }}>
                <View style={{ height: 7, backgroundColor: 'rgba(255,255,255,0.14)', borderRadius: 999, overflow: 'hidden' }}>
                  <View style={{ width: `${pct}%`, height: '100%', backgroundColor: th.accent, borderRadius: 999 }} />
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
                  <Text style={{ ...font(th.mono, 400), fontSize: 10, color: 'rgba(255,255,255,0.55)', letterSpacing: 0.4, textTransform: 'uppercase' }}>{tier}</Text>
                  <Text style={{ ...font(th.mono, 400), fontSize: 10, color: 'rgba(255,255,255,0.55)', letterSpacing: 0.4, textTransform: 'uppercase' }}>{Math.max(0, nextTierAt - earned)} to {tiers[Math.min(tiers.length - 1, tierIdx + 1)]}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        <View style={{ paddingHorizontal: 20, rowGap: 22 }}>
          <Text style={{ ...font(th.sans, 400), fontSize: 13, color: th.muted, lineHeight: 18, marginTop: -4 }}>
            Tap a faded stamp to collect it when you’re there — at a race, when you meet a driver, or at a fan event.
          </Text>
          {groups.map(g => {
            const got = g.stamps.filter(s => s.earned).length;
            return (
              <View key={g.id}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <View>
                    <Kicker tone={g.tone}>{g.label}</Kicker>
                    <Text style={{ ...font(th.sans, 400), fontSize: 12.5, color: th.muted, marginTop: 4 }}>{g.sub}</Text>
                  </View>
                  <Text style={{ ...font(th.mono, 500), fontSize: 11, color: th.ink }}>{got}/{g.stamps.length}</Text>
                </View>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                  {g.stamps.map(s => (
                    <Stamp key={s.id} s={s} tone={g.tone} pulsing={justEarned === s.id} onCollect={() => !s.earned && collect(g.id, s.id)} />
                  ))}
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}
