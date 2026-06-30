// images.js — static require() map for bundled F1 artwork.
// RN's require() needs literal strings, so every asset is enumerated here.

export const IMAGES = {
  'av1': require('../assets/img/av1.png'),
  'av2': require('../assets/img/av2.png'),
  'bg-paddock': require('../assets/img/bg-paddock.png'),
  'creative-artwork': require('../assets/img/creative-artwork.png'),
  'creative-craft': require('../assets/img/creative-craft.png'),
  'creative-lego': require('../assets/img/creative-lego.png'),
  'creative-livery': require('../assets/img/creative-livery.png'),
  'drink-d1': require('../assets/img/drink-d1.png'),
  'drink-d2': require('../assets/img/drink-d2.png'),
  'drink-d3': require('../assets/img/drink-d3.png'),
  'drink-d4': require('../assets/img/drink-d4.png'),
  'drink-d5': require('../assets/img/drink-d5.png'),
  'drink-d6': require('../assets/img/drink-d6.png'),
  'feed-fans': require('../assets/img/feed-fans.png'),
  'feed-garage': require('../assets/img/feed-garage.png'),
  'feed-grandstand': require('../assets/img/feed-grandstand.png'),
  'feed-podium': require('../assets/img/feed-podium.png'),
  'house-aurora': require('../assets/img/house-aurora.png'),
  'house-halcyon': require('../assets/img/house-halcyon.png'),
  'house-meridian': require('../assets/img/house-meridian.png'),
  'house-pinnacle': require('../assets/img/house-pinnacle.png'),
  'house-strada': require('../assets/img/house-strada.png'),
  'house-verve': require('../assets/img/house-verve.png'),
  'news-n1': require('../assets/img/news-n1.png'),
  'news-n2': require('../assets/img/news-n2.png'),
  'news-n3': require('../assets/img/news-n3.png'),
  'news-n4': require('../assets/img/news-n4.png'),
  'news-n5': require('../assets/img/news-n5.png'),
  'news-n6': require('../assets/img/news-n6.png'),
  'recipe-r1': require('../assets/img/recipe-r1.png'),
  'recipe-r2': require('../assets/img/recipe-r2.png'),
  'recipe-r3': require('../assets/img/recipe-r3.png'),
  'recipe-r4': require('../assets/img/recipe-r4.png'),
  'recipe-r5': require('../assets/img/recipe-r5.png'),
  'recipe-r6': require('../assets/img/recipe-r6.png'),
  'track-marinabay': require('../assets/img/track-marinabay.png'),
  'track-monaco': require('../assets/img/track-monaco.png'),
  'track-monza': require('../assets/img/track-monza.png'),
  'track-silverstone': require('../assets/img/track-silverstone.png'),
  'track-spa': require('../assets/img/track-spa.png'),
  'track-suzuka': require('../assets/img/track-suzuka.png'),
};

// `img('news','n1')` → the bundled module for news-n1.png
export const img = (kind, id) => IMAGES[`${kind}-${id}`];

// Resolve any image reference to a RN source: a required module (number),
// a data path like 'img/feed-garage.png', or a bare key like 'news-n1'.
export function resolveImg(src) {
  if (src == null) return undefined;
  if (typeof src === 'number') return src; // already require()d
  let key = String(src);
  if (key.startsWith('img/')) key = key.slice(4);
  if (key.endsWith('.png')) key = key.slice(0, -4);
  return IMAGES[key];
}
