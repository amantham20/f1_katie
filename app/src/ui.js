// ui.js — shared primitives for PADDOCK (React Native port of ui.jsx)
import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { useTheme, font, lightenHex, glow } from './theme';
import { resolveImg } from './images';
import Icon from './Icon';

// "16/10" → 1.6
export function ratioNum(r) {
  if (typeof r === 'number') return r;
  const [a, b] = String(r).split('/').map(Number);
  return b ? a / b : a;
}

// ── Placeholder / real image (drops in generated F1 artwork) ───────────
export function PlaceholderImg({ label, tone = '#16181C', height, ratio, big = false, noCaption = false, src, children, style }) {
  const th = useTheme();
  const dims = ratio ? { width: '100%', aspectRatio: ratioNum(ratio) } : { width: '100%', height: height || 180 };
  const source = resolveImg(src);
  return (
    <View style={[dims, { position: 'relative', overflow: 'hidden', backgroundColor: source ? '#0A0B0F' : tone }, style]}>
      {source ? (
        <Image source={source} resizeMode="cover" style={StyleSheet.absoluteFill} />
      ) : (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(255,255,255,0.04)' }]} />
      )}
      {!noCaption && !source && (
        <View style={{ position: 'absolute', left: 12, bottom: 11, right: 12, flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ width: 6, height: 6, borderRadius: big ? 0 : 1, backgroundColor: 'rgba(255,255,255,0.9)', marginRight: 7 }} />
          <Text numberOfLines={1} style={{ ...font(th.mono, 400), fontSize: 10.5, letterSpacing: 0.42, color: 'rgba(255,255,255,0.92)', textTransform: 'uppercase', flex: 1 }}>{label}</Text>
        </View>
      )}
      {children}
    </View>
  );
}

// ── Kicker / category label ───────────────────────────────────────────────
export function Kicker({ children, tone, style, fontSize }) {
  const th = useTheme();
  const color = tone && tone !== 'none' ? tone : th.accent;
  const fs = fontSize || (style && style.fontSize) || 10.5;
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center' }, style]}>
      {tone !== 'none' && <View style={{ width: 14, height: 2.5, backgroundColor: color, borderRadius: 2, marginRight: 6 }} />}
      <Text style={{ ...font(th.kickerMono ? th.mono : th.sans, th.kickerWeight), fontSize: fs, letterSpacing: fs * 0.08, textTransform: 'uppercase', color }}>{children}</Text>
    </View>
  );
}

// ── Pill / chip ───────────────────────────────────────────────────────────
export function Chip({ children, tone, solid = false, style }) {
  const th = useTheme();
  const bg = solid ? (tone || th.accent) : (th.style === 'telemetry' ? th.panel : 'rgba(255,255,255,0.07)');
  const color = solid ? '#fff' : (tone ? lightenHex(tone, 0.18) : th.body);
  return (
    <Text style={[{
      ...font(th.mono, 500), fontSize: 10.5, letterSpacing: 0.42, textTransform: 'uppercase',
      paddingVertical: 4, paddingHorizontal: 9, borderRadius: th.chip, overflow: 'hidden',
      backgroundColor: bg, color,
      ...(th.style === 'editorial' ? { borderWidth: 1, borderColor: th.hairline } : null),
    }, style]}>{children}</Text>
  );
}

// ── Display heading ───────────────────────────────────────────────────────
export function H({ children, size = 26, lh = 1.02, weight = 700, style }) {
  const th = useTheme();
  return (
    <Text style={[{
      ...font(th.display, weight), fontSize: size, lineHeight: Math.round(size * lh),
      letterSpacing: size * -0.01, color: th.ink,
      textTransform: th.headlineUpper ? 'uppercase' : 'none',
    }, style]}>{children}</Text>
  );
}

// ── Card surface ──────────────────────────────────────────────────────────
// pad: number, or [vertical, horizontal]. style → outer (layout); shadow on outer,
// clip on inner so artwork rounds while the glow still shows.
export function Card({ children, onPress, pad = 0, style }) {
  const th = useTheme();
  const padStyle = Array.isArray(pad) ? { paddingVertical: pad[0], paddingHorizontal: pad[1] } : { padding: pad };
  const inner = (
    <View style={{ borderRadius: th.radius, overflow: 'hidden', ...th.cardBorder, ...padStyle, position: 'relative' }}>
      {children}
    </View>
  );
  const outer = [{ borderRadius: th.radius, backgroundColor: th.surface, ...th.card }, style];
  return onPress
    ? <Pressable onPress={onPress} style={outer}>{inner}</Pressable>
    : <View style={outer}>{inner}</View>;
}

// ── In-app segmented control ──────────────────────────────────────────────
export function SegTabs({ tabs, active, onChange }) {
  const th = useTheme();
  return (
    <View style={{ flexDirection: 'row', padding: 3, backgroundColor: th.panel, borderRadius: th.style === 'crisp' ? 12 : th.chip }}>
      {tabs.map((tb) => {
        const on = tb.id === active;
        return (
          <Pressable key={tb.id} onPress={() => onChange(tb.id)} style={{
            flex: 1, alignItems: 'center', justifyContent: 'center',
            backgroundColor: on ? th.surface : 'transparent',
            borderRadius: th.style === 'crisp' ? 10 : Math.max(2, th.chip - 2),
            paddingVertical: 8, paddingHorizontal: 6, marginHorizontal: 1,
          }}>
            <Text style={{ ...font(th.sans, 600), fontSize: 12.5, color: on ? th.ink : th.muted }}>{tb.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

// ── Big screen header (kicker + title) ────────────────────────────────────
export function ScreenHeader({ kicker, title, accent, right }) {
  const th = useTheme();
  return (
    <View style={{ paddingTop: 6, paddingHorizontal: 20, paddingBottom: 14, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
      <View style={{ flexShrink: 1 }}>
        <Kicker tone={accent || th.accent}>{kicker}</Kicker>
        <H size={38} weight={700} style={{ marginTop: 7, textTransform: 'uppercase', letterSpacing: -0.57 }}>{title}</H>
      </View>
      {right}
    </View>
  );
}

// ── Bottom tab bar (liquid-glass) ─────────────────────────────────────────
export function TabBar({ active, onChange, insetBottom = 0 }) {
  const th = useTheme();
  const items = [
    { id: 'feed', label: 'Feed', icon: 'users' },
    { id: 'news', label: 'News', icon: 'news' },
    { id: 'race', label: 'Race', icon: 'flag' },
    { id: 'kitchen', label: 'Kitchen', icon: 'kitchen' },
    { id: 'you', label: 'You', icon: 'user' },
  ];
  return (
    <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 40, paddingBottom: Math.max(insetBottom, 14), paddingTop: 8, backgroundColor: th.page }}>
      <View style={{ marginHorizontal: 16, height: 60, borderRadius: 22, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(255,255,255,0.12)' }}>
        <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
        <View style={[StyleSheet.absoluteFill, { backgroundColor: th.glass }]} />
        <View style={{ flexDirection: 'row', flex: 1 }}>
          {items.map((it) => {
            const on = it.id === active;
            return (
              <Pressable key={it.id} onPress={() => onChange(it.id)} style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={it.icon} size={23} color={on ? th.accent : '#7A828E'} stroke={on ? 2.3 : 2} />
                <Text style={{ ...font(th.mono, 500), fontSize: 9, letterSpacing: 0.54, textTransform: 'uppercase', color: on ? th.ink : '#7A828E', marginTop: 3 }}>{it.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

// ── In-screen top bar (brand / back) ───────────────────────────────
export function TopBar({ brand, onBack, right, accent, insetTop = 0 }) {
  const th = useTheme();
  return (
    <View style={{ paddingTop: insetTop + 10, backgroundColor: th.page, zIndex: 30 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, paddingBottom: 10, minHeight: 34 }}>
        {onBack ? (
          <Pressable onPress={onBack} style={{ flexDirection: 'row', alignItems: 'center', marginLeft: -4 }}>
            <Icon name="back" size={20} color={th.accent} stroke={2.4} />
            <Text style={{ ...font(th.sans, 600), fontSize: 15, color: th.ink, marginLeft: 4 }}>Back</Text>
          </Pressable>
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ ...font(th.display, 700), fontSize: 21, letterSpacing: 0.42, color: th.ink, textTransform: 'uppercase' }}>{brand || th.brand}</Text>
            <View style={{ width: 7, height: 7, backgroundColor: accent || th.accent, borderRadius: th.style === 'crisp' ? 999 : 1, marginLeft: 8 }} />
          </View>
        )}
        {right}
      </View>
    </View>
  );
}

// progress bar
export function Bar({ pct, tone, h = 7 }) {
  const th = useTheme();
  return (
    <View style={{ width: '100%', height: h, backgroundColor: th.panel, borderRadius: 999, overflow: 'hidden' }}>
      <View style={{ width: `${Math.max(0, Math.min(100, pct))}%`, height: '100%', backgroundColor: tone || th.accent, borderRadius: 999 }} />
    </View>
  );
}

// ── Shared buttons ──────────────────────────────────────────────────────
export function IconBtn({ icon, color, size = 18, stroke = 2, onPress, style }) {
  const th = useTheme();
  return (
    <Pressable onPress={onPress} style={[{
      width: 36, height: 36, borderRadius: th.style === 'crisp' ? 999 : 8,
      borderWidth: StyleSheet.hairlineWidth, borderColor: th.hairline, backgroundColor: th.surface,
      alignItems: 'center', justifyContent: 'center',
    }, style]}>
      <Icon name={icon} size={size} color={color || th.ink} stroke={stroke} />
    </Pressable>
  );
}

// floating glass button used on full-bleed detail heroes
export function GlassBtn({ icon, onPress, color = '#fff', size = 20, stroke = 2.4 }) {
  return (
    <Pressable onPress={onPress} style={{
      width: 40, height: 40, borderRadius: 999, alignItems: 'center', justifyContent: 'center',
      backgroundColor: 'rgba(0,0,0,0.4)', overflow: 'hidden',
    }}>
      <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill} />
      <Icon name={icon} size={size} color={color} stroke={stroke} />
    </Pressable>
  );
}
