// ui2.js — shared social/community primitives (React Native port of ui2.jsx)
import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { useTheme, font, lightenHex, hexA, glow } from './theme';
import { resolveImg } from './images';
import Icon from './Icon';
import { Card } from './ui';

// ── Avatar (circular, team-tinted ring, image or initials fallback) ──────────
export function Avatar({ src, name = '', size = 40, tone, ring = false, glowing = false }) {
  const th = useTheme();
  const source = resolveImg(src);
  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('');
  return (
    <View style={{
      width: size, height: size, borderRadius: 999, overflow: 'hidden', alignItems: 'center', justifyContent: 'center',
      backgroundColor: source ? '#1A1D24' : (tone || th.accent),
      borderWidth: ring ? 2 : StyleSheet.hairlineWidth, borderColor: ring ? (tone || th.accent) : 'rgba(255,255,255,0.12)',
      ...(glowing ? glow(tone || th.accent, 14) : null),
    }}>
      {source
        ? <Image source={source} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
        : <Text style={{ ...font(th.display, 700), fontSize: size * 0.38, color: '#fff' }}>{initials}</Text>}
    </View>
  );
}

// ── Like / comment engagement bar (interactive) ────────────────────────────
export function EngageBar({ likes = 0, comments = 0, tone }) {
  const th = useTheme();
  const [liked, setLiked] = React.useState(false);
  const c = tone || th.accent;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
      <Pressable onPress={() => setLiked(v => !v)} style={{ flexDirection: 'row', alignItems: 'center', marginRight: 18 }}>
        <Icon name="heart" size={19} color={liked ? c : th.muted} fill={liked ? c : 'none'} stroke={2} />
        <Text style={{ ...font(th.mono, 500), fontSize: 12.5, color: liked ? c : th.muted, marginLeft: 7 }}>{(likes + (liked ? 1 : 0)).toLocaleString()}</Text>
      </Pressable>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 18 }}>
        <Icon name="comment" size={18} color={th.muted} stroke={2} />
        <Text style={{ ...font(th.mono, 500), fontSize: 12.5, color: th.muted, marginLeft: 7 }}>{comments}</Text>
      </View>
      <View style={{ flex: 1 }} />
      <Icon name="share" size={16} color={th.muted} stroke={2} />
    </View>
  );
}

// ── Votable poll ────────────────────────────────────────────────────────────
export function PollWidget({ poll, tone, compact = false }) {
  const th = useTheme();
  const c = tone || th.accent;
  const [voted, setVoted] = React.useState(null);
  return (
    <View>
      {!compact && <Text style={{ ...font(th.sans, 600), fontSize: 14.5, color: th.ink, lineHeight: 18 }}>{poll.q}</Text>}
      <View style={{ marginTop: compact ? 0 : 8 }}>
        {poll.options.map((o, i) => {
          const on = voted === i;
          const show = voted !== null;
          return (
            <Pressable key={i} onPress={() => setVoted(i)} style={{
              borderWidth: 1, borderColor: on ? c : th.hairline, backgroundColor: th.panel,
              borderRadius: th.style === 'crisp' ? 10 : th.chip, paddingVertical: 10, paddingHorizontal: 12,
              overflow: 'hidden', marginTop: 7,
            }}>
              {show && <View style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: `${o.pct}%`, backgroundColor: hexA(c, on ? 0.32 : 0.16) }} />}
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ ...font(th.sans, 600), fontSize: 13.5, color: th.ink }}>{o.label}</Text>
                {show && <Text style={{ ...font(th.mono, 600), fontSize: 12, color: on ? lightenHex(c, 0.25) : th.muted }}>{o.pct}%</Text>}
              </View>
            </Pressable>
          );
        })}
      </View>
      <Text style={{ ...font(th.mono, 400), fontSize: 10, color: th.faint, letterSpacing: 0.4, textTransform: 'uppercase', marginTop: 6 }}>
        {poll.votes.toLocaleString()} votes{voted !== null ? ' · you voted' : ' · tap to vote'}
      </Text>
    </View>
  );
}

// ── Stat tile ───────────────────────────────────────────────────────────────
export function StatTile({ value, label, tone, icon, glowing = false }) {
  const th = useTheme();
  const c = tone || th.accent;
  return (
    <View style={{
      flex: 1, backgroundColor: th.panel, borderRadius: th.style === 'crisp' ? 14 : th.chip,
      paddingVertical: 13, paddingHorizontal: 12, borderWidth: 1, borderColor: th.hairline, overflow: 'hidden',
      ...(glowing ? glow(c, 16) : null),
    }}>
      {icon && <View style={{ position: 'absolute', top: 11, right: 11 }}><Icon name={icon} size={16} color={c} stroke={2} /></View>}
      <Text style={{ ...font(th.display, 700), fontSize: 30, color: th.ink, lineHeight: 27, letterSpacing: -0.3 }}>{value}</Text>
      <Text style={{ ...font(th.mono, 400), fontSize: 9.5, color: th.muted, letterSpacing: 0.57, textTransform: 'uppercase', marginTop: 6 }}>{label}</Text>
    </View>
  );
}

// ── Section divider label ───────────────────────────────────────────────────
export function Sect({ children, right }) {
  const th = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
      <Text style={{ ...font(th.display, 700), fontSize: 18, textTransform: 'uppercase', letterSpacing: 0.18, color: th.ink }}>{children}</Text>
      <View style={{ flex: 1, height: 1, backgroundColor: th.hairline, marginHorizontal: 10 }} />
      {right}
    </View>
  );
}

// ── Leaderboard ─────────────────────────────────────────────────────────────
export function Leaderboard({ rows, valueKey, valueSuffix = '', icon }) {
  const th = useTheme();
  return (
    <Card pad={[4, 16]}>
      {rows.map((r, i) => (
        <View key={r.rank} style={{
          flexDirection: 'row', alignItems: 'center', paddingVertical: 12,
          borderTopWidth: i ? 1 : 0, borderTopColor: th.hairline,
          marginHorizontal: r.you ? -16 : 0, paddingHorizontal: r.you ? 16 : 0,
          backgroundColor: r.you ? hexA(th.accent, 0.1) : 'transparent',
        }}>
          <Text style={{ ...font(th.display, 700), fontSize: 19, color: r.rank <= 3 ? th.accent : th.faint, width: 22 }}>{r.rank}</Text>
          <View style={{ marginRight: 12 }}><Avatar name={r.name} size={34} tone={th.accent} ring={r.you} /></View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={{ ...font(th.sans, 600), fontSize: 14.5, color: th.ink }}>{r.name}{r.you && <Text style={{ color: th.accent }}> · you</Text>}</Text>
            <Text style={{ ...font(th.mono, 400), fontSize: 10, color: th.faint }}>{r.handle}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {icon && <Icon name={icon} size={15} color={th.accent} fill={th.accent} stroke={2} />}
            <Text style={{ ...font(th.display, 700), fontSize: 22, color: th.ink, marginLeft: 6 }}>{r[valueKey]}</Text>
            {!!valueSuffix && <Text style={{ ...font(th.mono, 400), fontSize: 10, color: th.muted, textTransform: 'uppercase', marginLeft: 6 }}>{valueSuffix}</Text>}
          </View>
        </View>
      ))}
    </Card>
  );
}

// ── Kind badge for feed posts ───────────────────────────────────────────────
export const FEED_KIND = {
  photo:      { label: 'Photo',      icon: 'camera' },
  meme:       { label: 'Meme',       icon: 'sparkle' },
  prediction: { label: 'Prediction', icon: 'bolt' },
  diy:        { label: 'DIY',        icon: 'wrench' },
  discussion: { label: 'Discussion', icon: 'comment' },
};
