// App.js — PADDOCK shell: 5-tab nav (Feed · News · Race · Kitchen · You) + detail routing + theme
import React from 'react';
import { View, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import {
  SairaCondensed_500Medium, SairaCondensed_600SemiBold, SairaCondensed_700Bold, SairaCondensed_800ExtraBold,
} from '@expo-google-fonts/saira-condensed';
import { Oswald_500Medium, Oswald_600SemiBold, Oswald_700Bold } from '@expo-google-fonts/oswald';
import { Anton_400Regular } from '@expo-google-fonts/anton';
import {
  HankenGrotesk_400Regular, HankenGrotesk_500Medium, HankenGrotesk_600SemiBold, HankenGrotesk_700Bold,
} from '@expo-google-fonts/hanken-grotesk';
import { IBMPlexMono_400Regular, IBMPlexMono_500Medium, IBMPlexMono_600SemiBold } from '@expo-google-fonts/ibm-plex-mono';

import { makeTheme, ThemeCtx, TWEAK_DEFAULTS } from './src/theme';
import { IMAGES } from './src/images';
import { TabBar } from './src/ui';

import FeedScreen, { HouseScreen } from './src/screens/Feed';
import NewsScreen from './src/screens/News';
import RaceScreen, { TrackScreen } from './src/screens/Race';
import KitchenScreen, { CreativeScreen } from './src/screens/Kitchen';
import ProfileScreen, { StreakScreen } from './src/screens/Profile';
import PassportScreen from './src/screens/Passport';
import ScrapbookScreen from './src/screens/Scrapbook';
import { BingoScreen, BucketScreen, ChallengesScreen } from './src/screens/Play';
import SettingsSheet from './src/SettingsSheet';

function Shell() {
  const insets = useSafeAreaInsets();
  const [tweaks, setTweaks] = React.useState(TWEAK_DEFAULTS);
  const setTweak = (k, v) => setTweaks(prev => ({ ...prev, [k]: v }));
  const theme = React.useMemo(() => makeTheme(tweaks), [tweaks.style, tweaks.accent, tweaks.displayFont, tweaks.brand]);

  const [tab, setTab] = React.useState('feed');
  const [openArticle, setOpenArticle] = React.useState(null); // news detail
  const [openItem, setOpenItem] = React.useState(null);        // kitchen detail
  const [detail, setDetail] = React.useState(null);            // { kind, data }
  const [settings, setSettings] = React.useState(false);

  const switchTab = (id) => {
    if (id === tab) { setOpenArticle(null); setOpenItem(null); setDetail(null); }
    setTab(id);
  };
  const closeDetail = () => setDetail(null);

  const inDetail = (tab === 'news' && openArticle) || (tab === 'kitchen' && openItem) || !!detail;

  function renderDetail() {
    switch (detail.kind) {
      case 'house':      return <HouseScreen house={detail.data} onBack={closeDetail} />;
      case 'track':      return <TrackScreen track={detail.data} onBack={closeDetail} />;
      case 'passport':   return <PassportScreen onBack={closeDetail} />;
      case 'scrapbook':  return <ScrapbookScreen onBack={closeDetail} />;
      case 'bingo':      return <BingoScreen onBack={closeDetail} />;
      case 'bucket':     return <BucketScreen onBack={closeDetail} />;
      case 'challenges': return <ChallengesScreen onBack={closeDetail} />;
      case 'creative':   return <CreativeScreen onBack={closeDetail} />;
      case 'streak':     return <StreakScreen onBack={closeDetail} />;
      default:           return null;
    }
  }

  return (
    <ThemeCtx.Provider value={theme}>
      <View style={{ flex: 1, backgroundColor: theme.page }}>
        {/* fixed F1 carbon backdrop behind the screens */}
        <Image source={IMAGES['bg-paddock']} resizeMode="cover" style={StyleSheet.absoluteFill} />
        <View style={{ flex: 1 }}>
          {detail ? renderDetail() : (
            <>
              {tab === 'feed' && <FeedScreen onOpenHouse={(h) => setDetail({ kind: 'house', data: h })} />}
              {tab === 'news' && <NewsScreen layout={tweaks.homeLayout} openArticle={openArticle} setOpenArticle={setOpenArticle} />}
              {tab === 'race' && <RaceScreen onOpenTrack={(t) => setDetail({ kind: 'track', data: t })} />}
              {tab === 'kitchen' && <KitchenScreen openItem={openItem} setOpenItem={setOpenItem} />}
              {tab === 'you' && <ProfileScreen onOpenSub={(id) => setDetail({ kind: id })} onOpenSettings={() => setSettings(true)} />}
            </>
          )}
        </View>
        {!inDetail && <TabBar active={tab} onChange={switchTab} insetBottom={insets.bottom} />}
        <SettingsSheet visible={settings} onClose={() => setSettings(false)} tweaks={tweaks} setTweak={setTweak} />
        <StatusBar style="light" />
      </View>
    </ThemeCtx.Provider>
  );
}

export default function App() {
  const [loaded] = useFonts({
    SairaCondensed_500Medium, SairaCondensed_600SemiBold, SairaCondensed_700Bold, SairaCondensed_800ExtraBold,
    Oswald_500Medium, Oswald_600SemiBold, Oswald_700Bold,
    Anton_400Regular,
    HankenGrotesk_400Regular, HankenGrotesk_500Medium, HankenGrotesk_600SemiBold, HankenGrotesk_700Bold,
    IBMPlexMono_400Regular, IBMPlexMono_500Medium, IBMPlexMono_600SemiBold,
  });
  return (
    <SafeAreaProvider>
      {loaded ? <Shell /> : (
        <View style={{ flex: 1, backgroundColor: '#0B0D12', alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator color="#FF3B30" />
        </View>
      )}
    </SafeAreaProvider>
  );
}
