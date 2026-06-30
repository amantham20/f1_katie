// Scrapbook.js — F1 Season Scrapbook: per-race notes, photos, ratings, predictions, DOTD, ticket
import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { useTheme, font, hexA } from '../theme';
import { DR, TM } from '../lookups';
import { SCRAPBOOK } from '../data2';
import { PlaceholderImg, Chip, H, Card, TopBar, ScreenHeader } from '../ui';
import { Avatar, StatTile } from '../ui2';
import Icon from '../Icon';

function Stars({ value, onChange, size = 18 }) {
  const th = useTheme();
  return (
    <View style={{ flexDirection: 'row' }}>
      {[1, 2, 3, 4, 5].map(n => (
        <Pressable key={n} onPress={onChange ? () => onChange(n) : undefined} style={{ marginLeft: n > 1 ? 3 : 0 }}>
          <Icon name="star" size={size} color={n <= value ? '#F5A524' : th.faint} fill={n <= value ? '#F5A524' : 'none'} stroke={2} />
        </Pressable>
      ))}
    </View>
  );
}

function ScrapEntry({ entry }) {
  const th = useTheme();
  const e = entry;
  const dotd = DR(e.dotd); const dotdTeam = TM(dotd.team);
  const [rating, setRating] = React.useState(e.rating);
  const [ticket, setTicket] = React.useState(e.ticket);

  const uploadTicket = async () => {
    try {
      const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
      if (!res.canceled) setTicket(true);
    } catch (err) {}
  };

  return (
    <Card>
      {/* header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingTop: 15, paddingHorizontal: 16, paddingBottom: 12 }}>
        <Text style={{ fontSize: 30, marginRight: 13 }}>{e.flag}</Text>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <H size={22} weight={700} style={{ textTransform: 'uppercase' }}>{e.city}</H>
            {e.attended && <View style={{ marginLeft: 8 }}><Chip tone={th.accent}>Attended</Chip></View>}
          </View>
          <Text style={{ ...font(th.mono, 400), fontSize: 10.5, color: th.faint, marginTop: 2, letterSpacing: 0.3, textTransform: 'uppercase' }}>Round {e.round} · {e.date}</Text>
        </View>
        <Stars value={rating} onChange={setRating} />
      </View>

      {/* photos (bulk) */}
      {e.attended && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 13 }}>
          {['feed-grandstand', 'feed-podium', 'feed-fans', 'feed-garage'].map((p, i) => (
            <View key={i} style={{ width: 92, marginRight: 7, borderRadius: 10, overflow: 'hidden' }}>
              <PlaceholderImg label="" tone={th.accent} ratio="1/1" noCaption src={p} />
            </View>
          ))}
          <Pressable style={{ width: 92, height: 92, borderRadius: 10, borderWidth: 1.5, borderStyle: 'dashed', borderColor: th.hairline, backgroundColor: th.panel, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="plus" size={18} color={th.muted} stroke={2.2} />
            <Text style={{ ...font(th.mono, 400), fontSize: 8, color: th.muted, letterSpacing: 0.32, textTransform: 'uppercase', marginTop: 4 }}>{e.photos}</Text>
          </Pressable>
        </ScrollView>
      )}

      {/* note */}
      <View style={{ paddingHorizontal: 16 }}>
        <Text style={{ ...font(th.sans, 440), fontSize: 14.5, lineHeight: 22, color: th.body }}>{e.note}</Text>
      </View>

      {/* meta row: DOTD + prediction */}
      <View style={{ flexDirection: 'row', padding: 16, columnGap: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, backgroundColor: th.panel, borderWidth: 1, borderColor: th.hairline, borderRadius: th.style === 'crisp' ? 12 : th.chip, paddingVertical: 9, paddingHorizontal: 11 }}>
          <Avatar name={dotd.first + ' ' + dotd.last} size={32} tone={dotdTeam.tone} ring />
          <View style={{ marginLeft: 9, flex: 1 }}>
            <Text style={{ ...font(th.mono, 400), fontSize: 8.5, color: th.faint, letterSpacing: 0.51, textTransform: 'uppercase' }}>Driver of the Day</Text>
            <Text style={{ ...font(th.sans, 600), fontSize: 13.5, color: th.ink }}>{dotd.first} {dotd.last}</Text>
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, backgroundColor: th.panel, borderWidth: 1, borderColor: th.hairline, borderRadius: th.style === 'crisp' ? 12 : th.chip, paddingVertical: 9, paddingHorizontal: 11 }}>
          <Icon name="bolt" size={20} color={th.accent} stroke={2} fill={th.accent} />
          <View style={{ marginLeft: 9, flex: 1 }}>
            <Text style={{ ...font(th.mono, 400), fontSize: 8.5, color: th.faint, letterSpacing: 0.51, textTransform: 'uppercase' }}>Prediction</Text>
            <Text style={{ ...font(th.sans, 600), fontSize: 13.5, color: th.ink }}>{e.pred}</Text>
          </View>
        </View>
      </View>

      {/* ticket */}
      <View style={{ paddingHorizontal: 16, paddingBottom: 16 }}>
        {ticket ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', borderRadius: th.style === 'crisp' ? 12 : th.chip, paddingVertical: 12, paddingHorizontal: 14, backgroundColor: hexA(th.accent, 0.1), borderWidth: 1, borderStyle: 'dashed', borderColor: hexA(th.accent, 0.45) }}>
            <Icon name="ticket" size={22} color={th.accent} stroke={2} />
            <View style={{ flex: 1, marginLeft: 11 }}>
              <Text style={{ ...font(th.display, 700), fontSize: 15, color: th.ink, textTransform: 'uppercase' }}>{e.city} GP · Grandstand</Text>
              <Text style={{ ...font(th.mono, 400), fontSize: 9.5, color: th.muted, marginTop: 1 }}>Ticket saved to scrapbook</Text>
            </View>
            <Icon name="check" size={16} color={th.accent} stroke={3} />
          </View>
        ) : (
          <Pressable onPress={uploadTicket} style={{ borderRadius: th.style === 'crisp' ? 12 : th.chip, paddingVertical: 12, borderWidth: 1.5, borderStyle: 'dashed', borderColor: th.hairline, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="ticket" size={17} color={th.muted} stroke={2} />
            <Text style={{ ...font(th.sans, 600), fontSize: 13.5, color: th.muted, marginLeft: 8 }}>Upload your ticket</Text>
          </Pressable>
        )}
      </View>
    </Card>
  );
}

export default function ScrapbookScreen({ onBack }) {
  const th = useTheme();
  const insets = useSafeAreaInsets();
  const entries = SCRAPBOOK;
  const attended = entries.filter(e => e.attended).length;
  const avg = (entries.reduce((s, e) => s + e.rating, 0) / entries.length).toFixed(1);
  return (
    <View style={{ flex: 1 }}>
      <TopBar insetTop={insets.top} onBack={onBack} right={<Text style={{ ...font(th.mono, 400), fontSize: 11, color: th.muted }}>2026</Text>} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
        <ScreenHeader kicker="Your Season, Race by Race" title="Scrapbook" />
        <View style={{ paddingHorizontal: 20, rowGap: 16 }}>
          <View style={{ flexDirection: 'row', columnGap: 10 }}>
            <StatTile value={entries.length} label="Races logged" tone={th.accent} icon="book" />
            <StatTile value={attended} label="Attended live" tone={th.accent} icon="location" />
            <StatTile value={avg} label="Avg rating" tone={th.accent} icon="star" glowing />
          </View>
          {entries.map(e => <ScrapEntry key={e.round} entry={e} />)}
          <Pressable style={{ borderWidth: 1.5, borderStyle: 'dashed', borderColor: th.hairline, borderRadius: th.radius, paddingVertical: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="plus" size={17} color={th.muted} stroke={2.2} />
            <Text style={{ ...font(th.sans, 600), fontSize: 14, color: th.muted, marginLeft: 7 }}>Log another race</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}
