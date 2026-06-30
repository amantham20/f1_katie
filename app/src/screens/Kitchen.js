// Kitchen.js — Drinks & mocktails + recipes, with detail view + Creative Hub
import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, font, hexA, glow } from '../theme';
import { img } from '../images';
import { DRINKS, RECIPES } from '../data';
import { CREATIVE, CREATIVE_CATS } from '../data2';
import { PlaceholderImg, Kicker, Chip, H, Card, SegTabs, TopBar, ScreenHeader, GlassBtn } from '../ui';
import Icon from '../Icon';

function RaceTie({ text, tone }) {
  const th = useTheme();
  return (
    <View style={{
      marginTop: 16, paddingVertical: 13, paddingHorizontal: 15, borderRadius: th.radius,
      backgroundColor: th.style === 'crisp' ? hexA(tone, 0.07) : th.panel,
      ...(th.style === 'editorial' ? { borderWidth: 1, borderColor: th.hairline } : null),
      flexDirection: 'row',
    }}>
      <Icon name="flag" size={18} color={tone} stroke={2.2} style={{ marginTop: 1 }} />
      <View style={{ flex: 1, marginLeft: 11 }}>
        <Text style={{ ...font(th.mono, 600), fontSize: 9.5, color: tone, letterSpacing: 0.76, textTransform: 'uppercase', marginBottom: 3 }}>Race tie-in</Text>
        <Text style={{ ...font(th.sans, 400), fontSize: 13.5, lineHeight: 19, color: th.body, fontStyle: 'italic' }}>{text}</Text>
      </View>
    </View>
  );
}

function Stat({ label, value }) {
  const th = useTheme();
  return (
    <View style={{ flex: 1, paddingVertical: 11, paddingHorizontal: 13, borderRadius: th.style === 'crisp' ? 14 : th.chip, backgroundColor: th.surface, borderWidth: 1, borderColor: th.hairline }}>
      <Text style={{ ...font(th.mono, 400), fontSize: 9, color: th.faint, letterSpacing: 0.63, textTransform: 'uppercase' }}>{label}</Text>
      <Text style={{ ...font(th.display, 600), fontSize: 19, color: th.ink, marginTop: 3, lineHeight: 19 }}>{value}</Text>
    </View>
  );
}

function SubHead({ children }) {
  const th = useTheme();
  return <Text style={{ ...font(th.display, 700), fontSize: 18, textTransform: 'uppercase', letterSpacing: 0.36, color: th.ink, marginTop: 22, marginBottom: 11 }}>{children}</Text>;
}

function IngRow({ ing, tone, first }) {
  const th = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 11, borderTopWidth: first ? 0 : 1, borderTopColor: th.hairline }}>
      <View style={{ width: 18, height: 18, borderRadius: th.style === 'crisp' ? 999 : 4, borderWidth: 2, borderColor: tone, marginRight: 12 }} />
      <Text style={{ ...font(th.sans, 400), fontSize: 15, color: th.body, flex: 1 }}>{ing}</Text>
    </View>
  );
}

function Steps({ steps, tone }) {
  const th = useTheme();
  return (
    <View style={{ rowGap: 12 }}>
      {steps.map((s, i) => (
        <View key={i} style={{ flexDirection: 'row' }}>
          <View style={{ width: 28, height: 28, borderRadius: th.style === 'crisp' ? 999 : 6, backgroundColor: tone, alignItems: 'center', justifyContent: 'center', marginRight: 13 }}>
            <Text style={{ ...font(th.display, 700), fontSize: 16, color: '#fff' }}>{i + 1}</Text>
          </View>
          <Text style={{ ...font(th.sans, 400), fontSize: 15.5, lineHeight: 22, color: th.body, paddingTop: 4, flex: 1 }}>{s}</Text>
        </View>
      ))}
    </View>
  );
}

function DrinkDetail({ item, onBack }) {
  const th = useTheme();
  const insets = useSafeAreaInsets();
  const d = item;
  return (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
      <View>
        <PlaceholderImg label={'Styled pour — ' + d.name} tone={d.tone} height={300} big src={img('drink', d.id)} />
        <LinearGradient colors={['rgba(0,0,0,0.25)', 'transparent', 'rgba(0,0,0,0.05)']} locations={[0, 0.4, 1]} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} />
        <View style={{ position: 'absolute', top: insets.top + 8, left: 18, right: 18, flexDirection: 'row', justifyContent: 'space-between' }}>
          <GlassBtn icon="back" onPress={onBack} />
          <GlassBtn icon="bookmark" size={18} stroke={2} />
        </View>
      </View>
      <View style={{ paddingHorizontal: 20, marginTop: -26 }}>
        <Card pad={18}>
          <View style={{ flexDirection: 'row', marginBottom: 10 }}>
            <Chip tone={d.tone} solid style={{ marginRight: 7 }}>{d.tag}</Chip>
            <Chip style={{ marginRight: 7 }}>{d.kick}</Chip>
            <Chip>{d.time}</Chip>
          </View>
          <H size={30} weight={700} lh={1.0}>{d.name}</H>
          <Text style={{ ...font(th.sans, 440), fontSize: 15.5, lineHeight: 22, color: th.muted, marginTop: 10 }}>{d.blurb}</Text>
        </Card>

        <RaceTie text={d.tie} tone={d.tone} />

        <View style={{ flexDirection: 'row', columnGap: 12, marginTop: 18 }}>
          <Stat label="Serve in" value={d.glass.split(',')[0]} />
          <Stat label="Effort" value={d.time} />
        </View>

        <SubHead>Ingredients</SubHead>
        <Card pad={[6, 16]}>
          {d.ingredients.map((ing, i) => <IngRow key={i} ing={ing} tone={d.tone} first={i === 0} />)}
        </Card>

        <SubHead>Method</SubHead>
        <Steps steps={d.steps} tone={d.tone} />
      </View>
    </ScrollView>
  );
}

function RecipeDetail({ item, onBack }) {
  const th = useTheme();
  const insets = useSafeAreaInsets();
  const r = item;
  return (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
      <View>
        <PlaceholderImg label={'Finished plate — ' + r.name} tone={r.tone} height={300} big src={img('recipe', r.id)} />
        <LinearGradient colors={['rgba(0,0,0,0.25)', 'transparent']} locations={[0, 0.45]} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} />
        <View style={{ position: 'absolute', top: insets.top + 8, left: 18, right: 18, flexDirection: 'row', justifyContent: 'space-between' }}>
          <GlassBtn icon="back" onPress={onBack} />
          <GlassBtn icon="share" size={17} stroke={2} />
        </View>
      </View>
      <View style={{ paddingHorizontal: 20, marginTop: -26 }}>
        <Card pad={18}>
          <Kicker tone={r.tone}>{r.cuisine} · Themed Bake</Kicker>
          <H size={30} weight={700} lh={1.0} style={{ marginTop: 8 }}>{r.name}</H>
          <Text style={{ ...font(th.sans, 440), fontSize: 15.5, lineHeight: 22, color: th.muted, marginTop: 10 }}>{r.blurb}</Text>
        </Card>

        <View style={{ flexDirection: 'row', columnGap: 10, marginTop: 16 }}>
          <Stat label="Time" value={r.time.split('+')[0]} />
          <Stat label="Level" value={r.level} />
          <Stat label="Serves" value={String(r.serves)} />
        </View>

        <RaceTie text={r.tie} tone={r.tone} />

        <SubHead>Ingredients</SubHead>
        <Card pad={[6, 16]}>
          {r.ingredients.map((ing, i) => <IngRow key={i} ing={ing} tone={r.tone} first={i === 0} />)}
        </Card>

        <SubHead>Method</SubHead>
        <Steps steps={r.steps} tone={r.tone} />
      </View>
    </ScrollView>
  );
}

// ── Kitchen listing ───────────────────────────────────────────────────────
function FeatureHero({ item, onOpen }) {
  const th = useTheme();
  return (
    <Card onPress={() => onOpen(item)}>
      <PlaceholderImg label={'Hero pour — ' + item.name} tone={item.tone} ratio="16/10" big noCaption src={img('drink', item.id)}>
        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.1)', 'rgba(0,0,0,0.72)']} locations={[0.3, 0.58, 1]} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} />
        <View style={{ position: 'absolute', left: 16, right: 16, bottom: 14 }}>
          <View style={{ flexDirection: 'row' }}><Chip tone={item.tone} solid style={{ marginBottom: 9 }}>Editor's Pick</Chip></View>
          <H size={28} weight={700} lh={1.0} style={{ color: '#fff' }}>{item.name}</H>
          <Text style={{ ...font(th.mono, 400), fontSize: 11, color: 'rgba(255,255,255,0.85)', marginTop: 6, letterSpacing: 0.33, textTransform: 'uppercase' }}>{item.tag} · {item.time}</Text>
        </View>
      </PlaceholderImg>
    </Card>
  );
}

function DrinkCard({ item, onOpen }) {
  const th = useTheme();
  return (
    <Card onPress={() => onOpen(item)} style={{ width: '48.5%', marginBottom: 13 }}>
      <PlaceholderImg label={item.name} tone={item.tone} ratio="1/1" src={img('drink', item.id)} />
      <View style={{ padding: 12 }}>
        <View style={{ flexDirection: 'row' }}><Chip tone={item.tone}>{item.tag}</Chip></View>
        <H size={18} weight={600} lh={1.05} style={{ marginTop: 8 }}>{item.name}</H>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
          <Icon name="timer" size={13} color={th.faint} stroke={2} />
          <Text style={{ ...font(th.mono, 400), fontSize: 10, color: th.faint, letterSpacing: 0.3, textTransform: 'uppercase', marginLeft: 6 }}>{item.time}</Text>
        </View>
      </View>
    </Card>
  );
}

function RecipeRow({ item, onOpen }) {
  const th = useTheme();
  return (
    <Pressable onPress={() => onOpen(item)} style={{ flexDirection: 'row' }}>
      <Card style={{ width: 96 }}><PlaceholderImg label={item.cuisine} tone={item.tone} ratio="1/1" src={img('recipe', item.id)} /></Card>
      <View style={{ flex: 1, minWidth: 0, marginLeft: 13 }}>
        <Kicker tone={item.tone}>{item.cuisine}</Kicker>
        <H size={19} weight={600} lh={1.05} style={{ marginTop: 6 }}>{item.name}</H>
        <View style={{ flexDirection: 'row', marginTop: 8, alignItems: 'center' }}>
          <Icon name="timer" size={12} color={th.faint} stroke={2} />
          <Text style={{ ...font(th.mono, 400), fontSize: 10, color: th.faint, letterSpacing: 0.3, textTransform: 'uppercase', marginLeft: 4 }}>{item.time.split('+')[0]}</Text>
          <Text style={{ ...font(th.mono, 400), fontSize: 10, color: th.faint, letterSpacing: 0.3, textTransform: 'uppercase', marginLeft: 12 }}>{item.level}</Text>
          <Text style={{ ...font(th.mono, 400), fontSize: 10, color: th.faint, letterSpacing: 0.3, textTransform: 'uppercase', marginLeft: 12 }}>Serves {item.serves}</Text>
        </View>
      </View>
    </Pressable>
  );
}

// ── Creative Hub: fan-uploaded liveries, artwork, food, cocktails, LEGO, crafts ──
export function CreativeHub() {
  const th = useTheme();
  const [cat, setCat] = React.useState('all');
  const items = cat === 'all' ? CREATIVE : CREATIVE.filter(c => c.cat === cat);
  return (
    <View style={{ rowGap: 16 }}>
      {/* upload CTA */}
      <View style={{
        borderRadius: th.style === 'crisp' ? 18 : th.radius, padding: 16, flexDirection: 'row', alignItems: 'center',
        backgroundColor: hexA(th.accent, 0.14), borderWidth: 1, borderColor: hexA(th.accent, 0.4), ...glow(th.accent, 14),
      }}>
        <View style={{ width: 46, height: 46, borderRadius: 999, backgroundColor: th.accent, alignItems: 'center', justifyContent: 'center', ...glow(th.accent, 12) }}>
          <Icon name="upload" size={22} color="#fff" stroke={2.2} />
        </View>
        <View style={{ flex: 1, marginLeft: 13 }}>
          <Text style={{ ...font(th.display, 700), fontSize: 18, color: th.ink, textTransform: 'uppercase' }}>Share your build</Text>
          <Text style={{ ...font(th.sans, 400), fontSize: 12.5, color: th.muted, marginTop: 1 }}>Liveries, art, bakes, cocktails, LEGO & crafts</Text>
        </View>
        <Icon name="chevron" size={18} color={th.muted} stroke={2.2} />
      </View>

      {/* category chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {[{ id: 'all', label: 'All', icon: 'grid', tone: th.accent }, ...CREATIVE_CATS].map(c => {
          const on = c.id === cat;
          return (
            <Pressable key={c.id} onPress={() => setCat(c.id)} style={{
              flexDirection: 'row', alignItems: 'center',
              borderWidth: on ? 0 : 1, borderColor: th.hairline, backgroundColor: on ? c.tone : 'transparent',
              borderRadius: th.chip, paddingVertical: 8, paddingHorizontal: 13, marginRight: 8,
              ...(on ? glow(c.tone, 12) : null),
            }}>
              <Icon name={c.icon} size={14} color={on ? '#fff' : c.tone} stroke={2.2} fill={c.icon === 'sparkle' && on ? '#fff' : 'none'} />
              <Text style={{ ...font(th.mono, 600), fontSize: 11, color: on ? '#fff' : th.muted, letterSpacing: 0.33, textTransform: 'uppercase', marginLeft: 6 }}>{c.label}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* gallery */}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        {items.map(c => (
          <Card key={c.id} style={{ width: '48.5%', marginBottom: 13 }}>
            <View>
              <PlaceholderImg label="" tone={c.tone} ratio="1/1" noCaption src={c.img} />
              <View style={{ position: 'absolute', top: 8, left: 8 }}><Chip tone={c.tone} solid>{CREATIVE_CATS.find(k => k.id === c.cat)?.label || c.cat}</Chip></View>
            </View>
            <View style={{ padding: 12 }}>
              <H size={16} weight={600} lh={1.08}>{c.title}</H>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 9 }}>
                <Text style={{ ...font(th.mono, 400), fontSize: 10, color: th.faint }}>{c.author}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Icon name="heart" size={13} color={c.tone} fill={c.tone} stroke={2} />
                  <Text style={{ ...font(th.mono, 600), fontSize: 10.5, color: c.tone, marginLeft: 4 }}>{c.likes.toLocaleString()}</Text>
                </View>
              </View>
            </View>
          </Card>
        ))}
      </View>
    </View>
  );
}

export default function KitchenScreen({ openItem, setOpenItem }) {
  const th = useTheme();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = React.useState('drinks');
  if (openItem) {
    return openItem._kind === 'recipe'
      ? <RecipeDetail item={openItem} onBack={() => setOpenItem(null)} />
      : <DrinkDetail item={openItem} onBack={() => setOpenItem(null)} />;
  }
  const openDrink = (d) => setOpenItem({ ...d, _kind: 'drink' });
  const openRecipe = (r) => setOpenItem({ ...r, _kind: 'recipe' });
  const [hero, ...drinks] = DRINKS;
  return (
    <View style={{ flex: 1 }}>
      <TopBar insetTop={insets.top} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
        <ScreenHeader kicker="Drinks · Bakes · Race-day eats" title="Kitchen" />
        <View style={{ paddingHorizontal: 20, paddingBottom: 14 }}>
          <SegTabs tabs={[{ id: 'drinks', label: 'Drinks' }, { id: 'recipes', label: 'Bake & Cook' }, { id: 'creative', label: 'Creative' }]} active={tab} onChange={setTab} />
        </View>
        <View style={{ paddingHorizontal: 20 }}>
          {tab === 'creative' ? <CreativeHub /> : tab === 'drinks' ? (
            <View style={{ rowGap: 16 }}>
              <FeatureHero item={hero} onOpen={openDrink} />
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                {drinks.map(d => <DrinkCard key={d.id} item={d} onOpen={openDrink} />)}
              </View>
            </View>
          ) : (
            <View style={{ rowGap: 18 }}>
              {RECIPES.map((r, i) => (
                <View key={r.id} style={{ rowGap: 18 }}>
                  <RecipeRow item={r} onOpen={openRecipe} />
                  {i < RECIPES.length - 1 && <View style={{ height: 1, backgroundColor: th.hairline }} />}
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

// wrapper with back button, for the profile "My Uploads" route
export function CreativeScreen({ onBack }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1 }}>
      <TopBar insetTop={insets.top} onBack={onBack} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
        <ScreenHeader kicker="Fan Creations" title="Creative" />
        <View style={{ paddingHorizontal: 20 }}><CreativeHub /></View>
      </ScrollView>
    </View>
  );
}
