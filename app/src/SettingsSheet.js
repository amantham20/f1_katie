// SettingsSheet.js — in-app "Tweaks": switch visual style, accent, headline font, news layout, brand.
import React from 'react';
import { Modal, View, Text, Pressable, TextInput, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, font } from './theme';
import Icon from './Icon';

function Segment({ options, value, onChange }) {
  const th = useTheme();
  return (
    <View style={{ flexDirection: 'row', padding: 3, backgroundColor: th.panel, borderRadius: 12 }}>
      {options.map(o => {
        const on = o.value === value;
        return (
          <Pressable key={o.value} onPress={() => onChange(o.value)} style={{ flex: 1, paddingVertical: 9, alignItems: 'center', borderRadius: 9, backgroundColor: on ? th.surface : 'transparent', marginHorizontal: 1 }}>
            <Text style={{ ...font(th.sans, 600), fontSize: 12.5, color: on ? th.ink : th.muted }}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function Row({ label, children }) {
  const th = useTheme();
  return (
    <View style={{ marginBottom: 18 }}>
      <Text style={{ ...font(th.mono, 600), fontSize: 10, color: th.muted, letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 8 }}>{label}</Text>
      {children}
    </View>
  );
}

export default function SettingsSheet({ visible, onClose, tweaks, setTweak }) {
  const th = useTheme();
  const insets = useSafeAreaInsets();
  const accents = ['#FF3B30', '#2D7DFF', '#16C79A', '#B57BFF', '#F5A524'];
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <Pressable style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' }} onPress={onClose} />
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: th.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingBottom: insets.bottom + 16, borderTopWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(255,255,255,0.12)' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, paddingBottom: 8 }}>
          <Text style={{ ...font(th.display, 700), fontSize: 22, color: th.ink, textTransform: 'uppercase' }}>Tweaks</Text>
          <Pressable onPress={onClose} style={{ width: 30, height: 30, borderRadius: 999, backgroundColor: th.panel, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="plus" size={18} color={th.muted} stroke={2.2} style={{ transform: [{ rotate: '45deg' }] }} />
          </Pressable>
        </View>
        <ScrollView style={{ maxHeight: 460 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8 }} showsVerticalScrollIndicator={false}>
          <Row label="Visual style">
            <Segment value={tweaks.style} onChange={(v) => setTweak('style', v)}
              options={[{ value: 'crisp', label: 'Crisp' }, { value: 'editorial', label: 'Editorial' }, { value: 'telemetry', label: 'Telemetry' }]} />
          </Row>
          <Row label="Accent">
            <View style={{ flexDirection: 'row' }}>
              {accents.map(c => {
                const on = c.toLowerCase() === String(tweaks.accent).toLowerCase();
                return (
                  <Pressable key={c} onPress={() => setTweak('accent', c)} style={{ width: 46, height: 36, borderRadius: 9, backgroundColor: c, marginRight: 8, borderWidth: on ? 2.5 : 0, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
                    {on && <Icon name="check" size={16} color="#fff" stroke={3} />}
                  </Pressable>
                );
              })}
            </View>
          </Row>
          <Row label="Headline font">
            <Segment value={tweaks.displayFont} onChange={(v) => setTweak('displayFont', v)}
              options={[{ value: "'Saira Condensed'", label: 'Saira' }, { value: "'Oswald'", label: 'Oswald' }, { value: "'Anton'", label: 'Anton' }]} />
          </Row>
          <Row label="News layout">
            <Segment value={tweaks.homeLayout} onChange={(v) => setTweak('homeLayout', v)}
              options={[{ value: 'feed', label: 'Feed' }, { value: 'magazine', label: 'Grid' }, { value: 'headlines', label: 'List' }]} />
          </Row>
          <Row label="App name">
            <TextInput value={tweaks.brand} onChangeText={(v) => setTweak('brand', v)} placeholderTextColor={th.faint}
              style={{ ...font(th.sans, 600), fontSize: 15, color: th.ink, backgroundColor: th.panel, borderRadius: 10, paddingVertical: 11, paddingHorizontal: 14 }} />
          </Row>
        </ScrollView>
      </View>
    </Modal>
  );
}
