# PADDOCK — F1 Fan App (Expo / React Native)

A native mobile implementation of the **PADDOCK** design from Claude Design — a dark,
sleek, glowing-night-race F1 fan companion. This is a faithful port of the HTML/CSS/JS
prototype in `../project/paddock/` to **Expo (React Native)**.

## Run it

```bash
npm install        # already installed in this workspace
npx expo start     # then press i (iOS), a (Android), or w (web)
```

> `expo install` needs `api.expo.dev`; if your network policy blocks it, install
> packages with `npm install <pkg>` directly (versions are already pinned for SDK 56).

## What's here

A 5-tab app — **Feed · News · Race · Kitchen · You** — with cross-app detail routing.

| Area | Screen | Highlights |
|------|--------|-----------|
| Feed | `src/screens/Feed.js` | Community posts (like/comment, kind tags), Team Houses strip + full House pages (banner, season points, drivers, polls, wall) |
| News | `src/screens/News.js` | 3 switchable layouts (Feed / Grid / List), article detail, standings + next-race widgets |
| Race | `src/screens/Race.js` | Weekend Hub (schedule, weather, fan polls, chat) + Track Explorer (neon circuits, check-in, photos, tips) |
| Kitchen | `src/screens/Kitchen.js` | Drinks & recipes with detail views, Creative Hub gallery |
| You | `src/screens/Profile.js` | Editable photo, 6-rank ladder, favourites, badges, prediction stats + streak board |
| You ▸ sub | `Passport.js`, `Scrapbook.js`, `Play.js` | Passport stamps/tiers, season scrapbook, bingo, bucket list, design challenges |

### Foundations
- `src/theme.js` — theme tokens derived from "tweaks" (style / accent / font), plus
  color (`hexA`, `lightenHex`), `glow()` → RN shadow, and a `font()` resolver that maps
  family + weight to the loaded Google Font face.
- `src/Icon.js` — the full geometric icon set (react-native-svg).
- `src/ui.js`, `src/ui2.js` — shared primitives (`Card`, `Chip`, `H`, `TabBar`, `Avatar`,
  `PollWidget`, `Leaderboard`, …).
- `src/images.js` — static `require()` map for the 40+ bundled PNG illustrations.
- `src/SettingsSheet.js` — in-app **Tweaks** (open via the gear on the **You** tab):
  switch visual style (Crisp / Editorial / Telemetry), accent colour, headline font,
  news layout, and app name — live, exactly like the prototype's Tweaks panel.

## Porting notes
- The simulated iOS device frame is dropped — this runs on the real device (SafeArea insets).
- CSS gradients → `expo-linear-gradient`; backdrop-blur (tab bar, glass buttons) → `expo-blur`;
  box-shadow / night glow → RN shadow props; SVG icons → `react-native-svg`.
- The profile photo and scrapbook ticket use `expo-image-picker`; the picked avatar
  persists via `AsyncStorage`.
- Teams/drivers are fictional and circuit references are geographic only, matching the
  prototype's trademark-safe approach.
