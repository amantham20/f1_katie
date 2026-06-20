// data2.jsx — content for the expanded PADDOCK (profile, feed, houses, creative, tracks, race hub, scrapbook, streaks)
// All teams/drivers fictional; circuit locations are real geography only.

// ── The fan (you) ─────────────────────────────────────────────────────────
const PROFILE = {
  name: 'Alex Rivers',
  handle: '@alexapex',
  since: '2024',
  favDriver: 'valenti',
  favTeam: 'strada',
  avatar: 'img/av1.png',
  communityRank: 1284,
  communityTotal: 48210,
  points: 7420,            // season fan points → drives rank
  predictions: { made: 64, correct: 41, podiums: 22, poles: 14 },
  streak: 7,
  bestStreak: 12,
};

// Six fan ranks, by points threshold.
const RANKS = [
  { name: 'Rookie Fan',     at: 0,     icon: 'wheel' },
  { name: 'Pit Crew',       at: 1500,  icon: 'wrench' },
  { name: 'Strategist',     at: 3500,  icon: 'poll' },
  { name: 'Race Engineer',  at: 6000,  icon: 'bolt' },
  { name: 'Team Principal',  at: 9000,  icon: 'star' },
  { name: 'World Champion',  at: 13000, icon: 'trophy' },
];

// Achievement badges.
const BADGES = [
  { id: 'g1', name: 'First Stamp',     tone: '#E8341C', icon: 'passport', earned: true,  sub: 'Collected your first passport stamp' },
  { id: 'g2', name: 'Night Owl',       tone: '#0AA0B5', icon: 'sparkle',  earned: true,  sub: 'Attended a night race' },
  { id: 'g3', name: 'Podium Predictor',tone: '#C99700', icon: 'medal',    earned: true,  sub: 'Called a full podium correctly' },
  { id: 'g4', name: 'Streak x7',       tone: '#7A2BFF', icon: 'fire',     earned: true,  sub: 'Seven correct predictions in a row' },
  { id: 'g5', name: 'Home Baker',      tone: '#058C4F', icon: 'kitchen',  earned: true,  sub: 'Cooked three Kitchen recipes' },
  { id: 'g6', name: 'Globetrotter',    tone: '#1F54FF', icon: 'map',      earned: false, sub: 'Check in at 5 circuits' },
  { id: 'g7', name: 'Grand Slam',      tone: '#E8341C', icon: 'trophy',   earned: false, sub: 'Pole + win + fastest lap, all predicted' },
  { id: 'g8', name: 'Full House',      tone: '#C99700', icon: 'checkFlag',earned: false, sub: 'Complete a full bingo card' },
];

// ── Community / Home feed ──────────────────────────────────────────────────
const FEED = [
  { id: 'f1', kind: 'photo', author: 'Priya Nair', handle: '@boxboxpriya', team: 'aurora', when: '12m',
    text: 'Garage doors up at Montréal — that livery under the lights never gets old 🔧', img: 'img/feed-garage.png',
    likes: 482, comments: 37 },
  { id: 'f2', kind: 'prediction', author: 'Marcus Bell', handle: '@strathead', team: 'strada', when: '38m',
    text: 'Locking it in for Canada: Valenti pole, Marchand wins, rain after lap 40. Streak is at 5 🔥',
    pred: { pole: 'VAL', win: 'MAR', extra: 'Rain L40+' }, likes: 219, comments: 88 },
  { id: 'f3', kind: 'meme', author: 'Jess Okonkwo', handle: '@vscthings', team: 'verve', when: '1h',
    text: 'me explaining undercut strategy to my family at dinner for the 4th time', img: 'img/feed-fans.png',
    likes: 1203, comments: 142 },
  { id: 'f4', kind: 'diy', author: 'Tom Reyes', handle: '@pitwalltom', team: 'meridian', when: '2h',
    text: 'Finished the LEGO build of my favourite challenger. Took a full race weekend 😅 worth it.',
    img: 'img/creative-lego.png', likes: 657, comments: 51 },
  { id: 'f5', kind: 'photo', author: 'Lena Fischer', handle: '@nightraces', team: 'pinnacle', when: '3h',
    text: 'Grandstand glow under the Marina Bay lights. Nothing beats a night race in person.',
    img: 'img/feed-grandstand.png', likes: 934, comments: 64 },
  { id: 'f6', kind: 'discussion', author: 'Dev Okafor', handle: '@aeroweekly', team: 'halcyon', when: '4h',
    text: 'Hot take: the reprofiled floor matters more than the engine map this weekend. Discuss. 🧵',
    likes: 311, comments: 176 },
  { id: 'f7', kind: 'photo', author: 'Sofia Marín', handle: '@podiumsofia', team: 'strada', when: '6h',
    text: 'Got the trophy shot from the grandstand. Confetti everywhere. Best day.', img: 'img/feed-podium.png',
    likes: 1488, comments: 97 },
];

// ── Team Houses ─────────────────────────────────────────────────────────────
const HOUSES = [
  { id: 'strada',   name: 'Strada House',   tone: '#E8341C', members: 12840, points: 48210, rank: 1, posts: 1240 },
  { id: 'aurora',   name: 'Aurora House',   tone: '#1F54FF', members: 14120, points: 46980, rank: 2, posts: 1502 },
  { id: 'meridian', name: 'Meridian House', tone: '#7A2BFF', members: 8430,  points: 31200, rank: 3, posts: 902 },
  { id: 'verve',    name: 'Verve House',    tone: '#058C4F', members: 7610,  points: 28740, rank: 4, posts: 810 },
  { id: 'halcyon',  name: 'Halcyon House',  tone: '#C99700', members: 5290,  points: 19450, rank: 5, posts: 540 },
  { id: 'pinnacle', name: 'Pinnacle House', tone: '#0AA0B5', members: 4980,  points: 17880, rank: 6, posts: 498 },
];

const HOUSE_POLLS = [
  { id: 'p1', q: 'Should the team prioritise the floor or the rear wing in Canada?', votes: 3421,
    options: [{ label: 'Floor', pct: 62 }, { label: 'Rear wing', pct: 38 }] },
  { id: 'p2', q: 'Who takes the start if it rains?', votes: 2890,
    options: [{ label: 'Lead driver', pct: 54 }, { label: 'Team call', pct: 46 }] },
];

// ── Creative Hub ────────────────────────────────────────────────────────────
const CREATIVE_CATS = [
  { id: 'liveries', label: 'Liveries', icon: 'car',     tone: '#E8341C' },
  { id: 'artwork',  label: 'Artwork',  icon: 'palette', tone: '#7A2BFF' },
  { id: 'food',     label: 'Food',     icon: 'kitchen', tone: '#058C4F' },
  { id: 'cocktails',label: 'Cocktails',icon: 'sparkle', tone: '#0AA0B5' },
  { id: 'lego',     label: 'LEGO',     icon: 'blocks',  tone: '#1F54FF' },
  { id: 'crafts',   label: 'Crafts',   icon: 'wrench',  tone: '#C99700' },
];
const CREATIVE = [
  { id: 'cr1', cat: 'liveries', title: 'Midnight Strada concept', author: '@inkliveries', img: 'img/creative-livery.png', likes: 842, tone: '#E8341C' },
  { id: 'cr2', cat: 'artwork',  title: 'Champion helmet study',   author: '@brushwork',   img: 'img/creative-artwork.png', likes: 1190, tone: '#7A2BFF' },
  { id: 'cr3', cat: 'lego',     title: 'Brick-built challenger',  author: '@pitwalltom',  img: 'img/creative-lego.png',   likes: 657, tone: '#1F54FF' },
  { id: 'cr4', cat: 'crafts',   title: 'Hand-painted pit board',  author: '@diygrid',     img: 'img/creative-craft.png',  likes: 423, tone: '#C99700' },
  { id: 'cr5', cat: 'food',     title: 'Monza tiramisù, my take', author: '@f1kitchen',   img: 'img/recipe-r1.png',       likes: 980, tone: '#058C4F' },
  { id: 'cr6', cat: 'cocktails',title: 'Pole Position Punch',     author: '@f1kitchen',   img: 'img/drink-d1.png',        likes: 1320, tone: '#0AA0B5' },
];

// ── Track Explorer ──────────────────────────────────────────────────────────
const TRACKS = [
  { id: 'monaco',      name: 'Monaco',      country: 'Monaco',   flag: '🇲🇨', len: '3.34 km', laps: 78, art: 'monaco',      visited: true,  photos: 24, tips: 18, night: false },
  { id: 'marinabay',   name: 'Marina Bay',  country: 'Singapore',flag: '🇸🇬', len: '4.94 km', laps: 62, art: 'marinabay',   visited: true,  photos: 12, tips: 21, night: true },
  { id: 'silverstone', name: 'Silverstone', country: 'Britain',  flag: '🇬🇧', len: '5.89 km', laps: 52, art: 'silverstone', visited: true,  photos: 31, tips: 27, night: false },
  { id: 'spa',         name: 'Spa',         country: 'Belgium',  flag: '🇧🇪', len: '7.00 km', laps: 44, art: 'spa',         visited: false, photos: 40, tips: 33, night: false },
  { id: 'monza',       name: 'Monza',       country: 'Italy',    flag: '🇮🇹', len: '5.79 km', laps: 53, art: 'monza',       visited: false, photos: 19, tips: 14, night: false },
  { id: 'suzuka',      name: 'Suzuka',      country: 'Japan',    flag: '🇯🇵', len: '5.81 km', laps: 53, art: 'suzuka',      visited: false, photos: 22, tips: 25, night: false },
];

const TRACK_TIPS = [
  { id: 't1', track: 'monaco', author: '@boxboxpriya', text: 'Sit at the Nouvelle Chicane for the best overtake views — get there early.', likes: 88 },
  { id: 't2', track: 'monaco', author: '@nightraces',  text: 'Walk up to the Casino Square on Thursday when the track is open. Unreal.', likes: 64 },
  { id: 't3', track: 'monaco', author: '@strathead',   text: 'Bring ear protection — the tunnel is louder than you can imagine.', likes: 51 },
];

// ── Race Weekend Hub (next race) ────────────────────────────────────────────
const RACE_HUB = {
  round: 8, city: 'Montréal', country: 'Canada', flag: '🇨🇦', circuit: 'Circuit Gilles Villeneuve',
  sessions: [
    { id: 's1', label: 'Practice 1', day: 'Fri', time: '13:30', done: true },
    { id: 's2', label: 'Practice 2', day: 'Fri', time: '17:00', done: true },
    { id: 's3', label: 'Practice 3', day: 'Sat', time: '12:30', done: false },
    { id: 's4', label: 'Qualifying', day: 'Sat', time: '16:00', done: false, hot: true },
    { id: 's5', label: 'Race',       day: 'Sun', time: '14:00', done: false, hot: true },
  ],
  weather: [
    { day: 'Fri', icon: 'sun',   temp: 24, rain: 5 },
    { day: 'Sat', icon: 'cloud', temp: 21, rain: 35 },
    { day: 'Sun', icon: 'cloud', temp: 19, rain: 70 },
  ],
  polls: [
    { id: 'rp1', q: 'Who takes pole at Montréal?', votes: 8420,
      options: [{ label: 'Valenti', pct: 44 }, { label: 'Marchand', pct: 33 }, { label: 'Bergström', pct: 23 }] },
    { id: 'rp2', q: 'Will we see rain in the race?', votes: 6110,
      options: [{ label: 'Yes', pct: 71 }, { label: 'No', pct: 29 }] },
  ],
};

// ── Season Scrapbook ────────────────────────────────────────────────────────
const SCRAPBOOK = [
  { round: 7, city: 'Monaco',    flag: '🇲🇨', date: 'May 25', rating: 5, attended: true, photos: 24,
    dotd: 'valenti', note: 'Watched from the Casino Square grandstand. The safety car restart was unreal — whole crowd on its feet.',
    pred: 'Called the Valenti win 🎯', ticket: true },
  { round: 6, city: 'Imola',     flag: '🇮🇹', date: 'May 18', rating: 4, attended: false, photos: 0,
    dotd: 'bergstrom', note: 'Watch party at the local. Bergström’s undercut was the move of the day.',
    pred: 'Podium 2/3 correct', ticket: false },
  { round: 5, city: 'Miami',     flag: '🇺🇸', date: 'May 4',  rating: 3, attended: false, photos: 0,
    dotd: 'marchand', note: 'Hot race, lots of tyre drama. Missed the start, caught the chaos.',
    pred: 'Streak broken here 😅', ticket: false },
  { round: 4, city: 'Suzuka',    flag: '🇯🇵', date: 'Apr 6',  rating: 5, attended: true, photos: 38,
    dotd: 'tanaka', note: 'Bucket-list circuit done. The figure-eight in person is a religious experience.',
    pred: 'Tanaka top-10 ✅', ticket: true },
];

// ── Predictions & streaks ───────────────────────────────────────────────────
const STREAK_BOARD = [
  { rank: 1, name: 'Marcus Bell', handle: '@strathead', streak: 14, you: false },
  { rank: 2, name: 'Priya Nair',  handle: '@boxboxpriya', streak: 11, you: false },
  { rank: 3, name: 'Alex Rivers', handle: '@alexapex',  streak: 7,  you: true },
  { rank: 4, name: 'Lena Fischer',handle: '@nightraces', streak: 6,  you: false },
  { rank: 5, name: 'Dev Okafor',  handle: '@aeroweekly', streak: 5,  you: false },
];

const BINGO_BOARD = [
  { rank: 1, name: 'Jess Okonkwo', handle: '@vscthings',  lines: 4, you: false },
  { rank: 2, name: 'Tom Reyes',    handle: '@pitwalltom', lines: 3, you: false },
  { rank: 3, name: 'Alex Rivers',  handle: '@alexapex',   lines: 2, you: true },
  { rank: 4, name: 'Sofia Marín',  handle: '@podiumsofia',lines: 2, you: false },
  { rank: 5, name: 'Lena Fischer', handle: '@nightraces', lines: 1, you: false },
];

Object.assign(window, {
  PROFILE, RANKS, BADGES, FEED, HOUSES, HOUSE_POLLS, CREATIVE_CATS, CREATIVE,
  TRACKS, TRACK_TIPS, RACE_HUB, SCRAPBOOK, STREAK_BOARD, BINGO_BOARD,
});
