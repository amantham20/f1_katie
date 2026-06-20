// data.jsx — all content for PADDOCK (fictional drivers/teams; real circuit locations only)

const TEAMS = {
  aurora:   { name: 'Aurora',   short: 'AUR', tone: '#1F54FF' },
  strada:   { name: 'Strada',   short: 'STR', tone: '#E8341C' },
  verve:    { name: 'Verve',    short: 'VRV', tone: '#058C4F' },
  meridian: { name: 'Meridian', short: 'MER', tone: '#7A2BFF' },
  halcyon:  { name: 'Halcyon',  short: 'HAL', tone: '#C99700' },
  pinnacle: { name: 'Pinnacle', short: 'PIN', tone: '#0AA0B5' },
};

const DRIVERS = [
  { id: 'valenti',  first: 'Nico',  last: 'Valenti',   num: 7,  code: 'VAL', team: 'aurora',   nat: 'ITA' },
  { id: 'marchand', first: 'Théo',  last: 'Marchand',  num: 4,  code: 'MAR', team: 'strada',   nat: 'FRA' },
  { id: 'bergstrom',first: 'Luca',  last: 'Bergström', num: 11, code: 'BER', team: 'aurora',   nat: 'SWE' },
  { id: 'salas',    first: 'Diego', last: 'Salas',     num: 19, code: 'SAL', team: 'verve',    nat: 'ESP' },
  { id: 'sorensen', first: 'Kai',   last: 'Sørensen',  num: 23, code: 'SOR', team: 'meridian', nat: 'DEN' },
  { id: 'haddad',   first: 'Omar',  last: 'Haddad',    num: 9,  code: 'HAD', team: 'strada',   nat: 'UAE' },
  { id: 'whitlock', first: 'Finn',  last: 'Whitlock',  num: 2,  code: 'WHI', team: 'halcyon',  nat: 'GBR' },
  { id: 'costa',    first: 'Rafa',  last: 'Costa',     num: 16, code: 'COS', team: 'verve',    nat: 'BRA' },
  { id: 'tanaka',   first: 'Sho',   last: 'Tanaka',    num: 27, code: 'TAN', team: 'pinnacle', nat: 'JPN' },
  { id: 'novak',    first: 'Adam',  last: 'Novák',     num: 31, code: 'NOV', team: 'meridian', nat: 'CZE' },
];

const STANDINGS = [
  { id: 'valenti',  pts: 287 },
  { id: 'marchand', pts: 264 },
  { id: 'bergstrom',pts: 219 },
  { id: 'salas',    pts: 198 },
  { id: 'sorensen', pts: 156 },
  { id: 'haddad',   pts: 141 },
  { id: 'whitlock', pts: 98  },
  { id: 'costa',    pts: 87  },
];

// Real circuit LOCATIONS (geographic) — no team/brand marks.
const RACES = [
  { round: 1,  city: 'Sakhir',       country: 'Bahrain',      date: 'Mar 2',  done: true,  flag: '🇧🇭' },
  { round: 2,  city: 'Jeddah',       country: 'Saudi Arabia', date: 'Mar 9',  done: true,  flag: '🇸🇦' },
  { round: 3,  city: 'Melbourne',    country: 'Australia',    date: 'Mar 23', done: true,  flag: '🇦🇺' },
  { round: 4,  city: 'Suzuka',       country: 'Japan',        date: 'Apr 6',  done: true,  flag: '🇯🇵' },
  { round: 5,  city: 'Miami',        country: 'United States',date: 'May 4',  done: true,  flag: '🇺🇸' },
  { round: 6,  city: 'Imola',        country: 'Italy',        date: 'May 18', done: true,  flag: '🇮🇹' },
  { round: 7,  city: 'Monaco',       country: 'Monaco',       date: 'May 25', done: true,  flag: '🇲🇨' },
  { round: 8,  city: 'Montréal',     country: 'Canada',       date: 'Jun 15', done: false, next: true, flag: '🇨🇦' },
  { round: 9,  city: 'Spielberg',    country: 'Austria',      date: 'Jun 29', done: false, flag: '🇦🇹' },
  { round: 10, city: 'Silverstone',  country: 'Britain',      date: 'Jul 6',  done: false, flag: '🇬🇧' },
  { round: 11, city: 'Spa',          country: 'Belgium',      date: 'Jul 27', done: false, flag: '🇧🇪' },
  { round: 12, city: 'Monza',        country: 'Italy',        date: 'Sep 7',  done: false, flag: '🇮🇹' },
  { round: 13, city: 'Marina Bay',   country: 'Singapore',    date: 'Sep 21', done: false, flag: '🇸🇬' },
  { round: 14, city: 'Austin',       country: 'United States',date: 'Oct 19', done: false, flag: '🇺🇸' },
];

const NEWS = [
  {
    id: 'n1', cat: 'Race Report', tone: '#E8341C', read: 4,
    kicker: 'Monaco Grand Prix',
    title: 'Valenti survives late safety car to win a tense Monaco',
    dek: 'A one-stop gamble and ice-cold restart hand Aurora their fourth win of the season on the streets of Monte Carlo.',
    author: 'Mara Linden', when: '2h ago', img: 'Trackside — Monte Carlo harbour',
    body: [
      'Nico Valenti converted pole into a controlled victory at the Monaco Grand Prix, holding his nerve through a chaotic final ten laps that threatened to unravel Aurora’s strategy.',
      'The safety car, deployed after Costa beached his Verve at the swimming pool chicane, bunched the field and gave Marchand a single shot at the restart. Valenti timed the run to the line perfectly, breaking the tow and easing clear into Sainte Dévote.',
      '“You don’t breathe until you cross the line here,” Valenti said afterwards. “Monaco never lets you relax. The whole team nailed the call.”',
      'Marchand held on for second despite blistering rear tyres, with Bergström completing the podium after a bold undercut on lap 28.',
    ],
  },
  {
    id: 'n2', cat: 'Tech', tone: '#1F54FF', read: 6,
    kicker: 'Upgrade Watch',
    title: 'Strada bring a reprofiled floor to Montréal',
    dek: 'New venturi tunnels and a revised beam wing aim to claw back the downforce deficit in low-speed corners.',
    author: 'Dev Okafor', when: '5h ago', img: 'Technical — floor detail',
    body: [
      'Strada will debut their most significant aerodynamic package of the year in Canada, centred on a reprofiled floor edge and freshly sculpted venturi tunnels.',
      'Engineers believe the update addresses a stubborn weakness in slow corners — exactly the kind that define the final sector around the Circuit Gilles Villeneuve.',
      'Expect side-by-side comparison runs in first practice before the team commits the package to both cars.',
    ],
  },
  {
    id: 'n3', cat: 'Rumour', tone: '#7A2BFF', read: 3,
    kicker: 'Silly Season',
    title: 'Whitlock linked with a shock Meridian switch for next year',
    dek: 'Paddock whispers grow louder as the Briton’s current deal nears its option deadline.',
    author: 'Pit Wall', when: '8h ago', img: 'Paddock — hospitality units',
    body: [
      'Finn Whitlock’s future is the talk of the paddock after a series of meetings with Meridian management were spotted over the Monaco weekend.',
      'Nothing is signed, and Halcyon insist they hold an option — but momentum, as ever in silly season, tends to write its own story.',
    ],
  },
  {
    id: 'n4', cat: 'Feature', tone: '#058C4F', read: 8,
    kicker: 'Long Read',
    title: 'The rookies rewriting the rulebook on race craft',
    dek: 'A new generation arrived without fear. We trace how three debutants are forcing the establishment to adapt.',
    author: 'Sloane Reyes', when: 'Yesterday', img: 'Portrait — helmet on grid',
    body: [
      'There is a particular kind of bravery that only shows up before a driver knows enough to be scared. This season’s rookies have it in abundance.',
      'From Tanaka’s late-braking around the outside to Novák’s metronomic tyre management, the class of this year is not waiting its turn — it is taking it.',
    ],
  },
  {
    id: 'n5', cat: 'Standings', tone: '#C99700', read: 2,
    kicker: 'Championship',
    title: 'Title fight tightens as Valenti’s lead trims to 23 points',
    dek: 'Marchand’s consistency keeps the championship alive heading into the European double-header.',
    author: 'Mara Linden', when: 'Yesterday', img: 'Data — championship graphic',
    body: [
      'With seven rounds gone, the championship has settled into a two-horse race — but the margin is thinning.',
      'Valenti leads on 287 points to Marchand’s 264, with Bergström a further 45 adrift in third.',
    ],
  },
  {
    id: 'n6', cat: 'Tech', tone: '#1F54FF', read: 5,
    kicker: 'Explainer',
    title: 'What is a “dirty air” deficit, and why does it decide races?',
    dek: 'A plain-English guide to the aerodynamic wake that makes following so hard — and overtaking harder.',
    author: 'Dev Okafor', when: '2 days ago', img: 'Diagram — aero wake',
    body: [
      'Every car punches a hole in the air. The car behind has to drive through the turbulent wake left in that hole — and turbulent air makes wings work worse.',
      'That, in a sentence, is why a faster car can sit two seconds behind a slower one for an entire stint and never find a way past.',
    ],
  },
];

const DRINKS = [
  { id: 'd1', name: 'Pole Position Punch', tag: 'Mocktail', tone: '#E8341C', time: '5 min', kick: 'Zero-proof',
    blurb: 'Blood orange, pomegranate and a fizz of ginger beer — bright, sharp and built for lights-out.',
    glass: 'Tall glass over crushed ice',
    ingredients: ['120ml blood orange juice', '40ml pomegranate juice', '15ml lime juice', 'Ginger beer to top', 'Rosemary sprig', 'Crushed ice'],
    steps: ['Fill a tall glass with crushed ice.', 'Add blood orange, pomegranate and lime; stir.', 'Top with ginger beer.', 'Slap the rosemary to release the oils and garnish.'],
    tie: 'Named for the buzz on the grid in the final seconds before the start.' },
  { id: 'd2', name: 'Safety Car Spritz', tag: 'Mocktail', tone: '#C99700', time: '4 min', kick: 'Zero-proof',
    blurb: 'A slow-down-and-savour spritz: alcohol-free aperitivo, soda and a fat wedge of orange.',
    glass: 'Wine glass, big ice cube',
    ingredients: ['60ml alcohol-free aperitivo', '90ml soda water', '60ml sparkling grape', 'Orange wedge', 'Large ice cube'],
    steps: ['Add a large ice cube to a wine glass.', 'Pour aperitivo and sparkling grape.', 'Top with soda, stir once.', 'Garnish with orange.'],
    tie: 'When the pace drops, this is what you sip while the field bunches up.' },
  { id: 'd3', name: 'Chequered Flag Cooler', tag: 'Mocktail', tone: '#16181C', time: '6 min', kick: 'Zero-proof',
    blurb: 'Black cherry and cola syrup, lime and soda — monochrome and dangerously easy.',
    glass: 'Highball over ice',
    ingredients: ['50ml black cherry syrup', '20ml lime juice', 'Cola to top', 'Soda splash', 'Cherry + lime to garnish'],
    steps: ['Build cherry syrup and lime over ice.', 'Top with cola and a splash of soda.', 'Stir gently and garnish.'],
    tie: 'Black-and-white, just like the flag that ends it all.' },
  { id: 'd4', name: 'Pit Stop Espresso Tonic', tag: 'Coffee', tone: '#7A2BFF', time: '3 min', kick: 'Caffeine',
    blurb: 'A two-second stop in a glass: cold tonic, a shot of espresso, citrus oils on top.',
    glass: 'Tumbler over ice',
    ingredients: ['1 shot espresso, cooled', '150ml tonic water', 'Orange twist', 'Ice'],
    steps: ['Fill a tumbler with ice and tonic.', 'Float the espresso slowly over a spoon.', 'Express an orange twist over the top.'],
    tie: 'Quick, sharp, and over before you know it — like a perfect stop.' },
  { id: 'd5', name: 'Podium Paloma', tag: 'Mocktail', tone: '#058C4F', time: '5 min', kick: 'Zero-proof',
    blurb: 'Grapefruit, lime and a salted rim — the celebration without the hangover.',
    glass: 'Salt-rimmed tumbler',
    ingredients: ['100ml grapefruit juice', '15ml lime juice', '10ml agave', 'Grapefruit soda to top', 'Sea salt rim'],
    steps: ['Salt the rim of a tumbler.', 'Shake juices and agave with ice.', 'Strain over fresh ice and top with soda.'],
    tie: 'For spraying — responsibly — from the top step.' },
  { id: 'd6', name: 'Tyre Smoke Cooler', tag: 'Mocktail', tone: '#0AA0B5', time: '7 min', kick: 'Zero-proof',
    blurb: 'Smoked rosemary, charred lemon and tonic — theatrical, smoky, completely alcohol-free.',
    glass: 'Coupe, smoked',
    ingredients: ['Charred lemon, 2 wedges', 'Smoked rosemary sprig', '20ml honey syrup', 'Tonic to top', 'Ice'],
    steps: ['Char the lemon wedges in a dry pan.', 'Muddle with honey syrup.', 'Add ice and tonic; stir.', 'Smoke a rosemary sprig and lay across the glass.'],
    tie: 'That acrid wisp off a locked-up front tyre — captured, deliciously.' },
];

const RECIPES = [
  { id: 'r1', name: 'Monza Tiramisù', cuisine: 'Italian', tone: '#E8341C', time: '30 min + chill', level: 'Easy', serves: 6,
    blurb: 'A no-bake classic from the Temple of Speed — espresso-soaked, cloud-light and built the night before.',
    ingredients: ['3 eggs, separated', '500g mascarpone', '100g caster sugar', '300ml strong espresso, cooled', '200g savoiardi', 'Cocoa, to dust'],
    steps: ['Whisk yolks with sugar until pale; fold in mascarpone.', 'Whip whites to soft peaks; fold through gently.', 'Dip savoiardi in espresso and layer in a dish.', 'Spoon over half the cream; repeat.', 'Chill overnight and dust with cocoa to serve.'],
    tie: 'Monza demands patience in the braking zones — and so does letting this set properly.' },
  { id: 'r2', name: 'Silverstone Victoria Sponge', cuisine: 'British', tone: '#1F54FF', time: '45 min', level: 'Easy', serves: 8,
    blurb: 'The home-race bake: two golden sponges, jam, cream, and a snowfall of icing sugar.',
    ingredients: ['200g butter, softened', '200g caster sugar', '4 eggs', '200g self-raising flour', 'Strawberry jam', '300ml double cream, whipped'],
    steps: ['Heat oven to 180°C. Line two tins.', 'Cream butter and sugar; beat in eggs.', 'Fold in flour and divide between tins.', 'Bake 20–25 min until springy.', 'Sandwich with jam and cream; dust with icing sugar.'],
    tie: 'Best eaten under grey skies with a flask of tea, ideally trackside.' },
  { id: 'r3', name: 'Suzuka Katsu Curry', cuisine: 'Japanese', tone: '#7A2BFF', time: '50 min', level: 'Medium', serves: 4,
    blurb: 'Crisp panko cutlet over a deep, glossy curry — comfort food for a figure-eight masterpiece.',
    ingredients: ['4 chicken breasts', '150g panko', '2 eggs + flour', 'Onion, carrot, garlic, ginger', '2 tbsp curry powder', '500ml stock', 'Soy + honey'],
    steps: ['Soften onion, carrot, garlic and ginger.', 'Stir in curry powder; add stock, soy and honey; simmer.', 'Crumb the chicken and fry until golden.', 'Blend the sauce smooth.', 'Slice katsu over rice and ladle over the curry.'],
    tie: 'Suzuka’s crossover is iconic — so is the crunch on a proper katsu.' },
  { id: 'r4', name: 'Spa Belgian Waffles', cuisine: 'Belgian', tone: '#058C4F', time: '40 min', level: 'Medium', serves: 4,
    blurb: 'Pearl-sugar Liège waffles with a caramelised crust — fuel for the Ardennes weather rollercoaster.',
    ingredients: ['250g flour', '7g instant yeast', '120ml warm milk', '2 eggs', '150g butter', '120g pearl sugar'],
    steps: ['Activate yeast in warm milk.', 'Mix flour, eggs and butter into a thick dough; prove 1hr.', 'Fold through pearl sugar.', 'Cook in a hot waffle iron until deep golden.'],
    tie: 'One minute sunshine, the next a downpour — Spa weather demands a warm waffle.' },
  { id: 'r5', name: 'Marina Bay Chilli Buns', cuisine: 'Singaporean', tone: '#0AA0B5', time: '1 hr', level: 'Hard', serves: 6,
    blurb: 'Soft milk buns stuffed with sticky chilli crab — a night-race feast under the lights.',
    ingredients: ['Milk bread dough', '300g crab meat', 'Chilli + tomato sambal', 'Egg', 'Spring onion', 'Sesame'],
    steps: ['Make and prove the milk bread dough.', 'Cook crab through the chilli sambal; cool.', 'Fill and shape the buns; second prove.', 'Egg-wash, sesame, and bake until golden.'],
    tie: 'Singapore races into the night — these are made for a late, glittering finish.' },
  { id: 'r6', name: 'Miami Key Lime Tarts', cuisine: 'American', tone: '#C99700', time: '35 min', level: 'Easy', serves: 6,
    blurb: 'Zesty, cooling, pastel-bright — the dessert equivalent of a poolside paddock.',
    ingredients: ['Digestive base', '400g condensed milk', '3 yolks', '120ml key lime juice', 'Lime zest', 'Cream to top'],
    steps: ['Press the biscuit base into tart tins.', 'Whisk condensed milk, yolks and lime juice.', 'Pour and bake 12 min; chill.', 'Top with cream and lime zest.'],
    tie: 'Bright, brash and a little bit neon — very Miami.' },
];

// Passport: stamps in three categories.
const PASSPORT = {
  tiers: ['Rookie', 'Privateer', 'Paddock Club', 'Legend'],
  groups: [
    { id: 'races', label: 'Race Meetings', sub: 'Attend a Grand Prix weekend', tone: '#E8341C',
      stamps: [
        { id: 'rm1', name: 'Silverstone', meta: 'Britain', earned: true,  when: '2025' },
        { id: 'rm2', name: 'Monaco',      meta: 'Monaco',  earned: true,  when: '2024' },
        { id: 'rm3', name: 'Spa',         meta: 'Belgium', earned: true,  when: '2024' },
        { id: 'rm4', name: 'Monza',       meta: 'Italy',   earned: false },
        { id: 'rm5', name: 'Suzuka',      meta: 'Japan',   earned: false },
        { id: 'rm6', name: 'Austin',      meta: 'USA',     earned: false },
      ] },
    { id: 'drivers', label: 'Drivers', sub: 'Meet or spot a driver', tone: '#1F54FF',
      stamps: [
        { id: 'dr1', name: 'N. Valenti',  meta: '#7',  earned: true,  when: 'Pit lane' },
        { id: 'dr2', name: 'T. Marchand', meta: '#4',  earned: true,  when: 'Autograph' },
        { id: 'dr3', name: 'L. Bergström',meta: '#11', earned: false },
        { id: 'dr4', name: 'K. Sørensen', meta: '#23', earned: false },
        { id: 'dr5', name: 'S. Tanaka',   meta: '#27', earned: false },
      ] },
    { id: 'events', label: 'Events', sub: 'Attend a fan event', tone: '#058C4F',
      stamps: [
        { id: 'ev1', name: 'Fan Zone',    meta: 'Live',  earned: true,  when: 'Silverstone' },
        { id: 'ev2', name: 'Track Walk',  meta: 'Sun',   earned: true,  when: 'Monaco' },
        { id: 'ev3', name: 'Pit Lane Walk',meta: 'Thu',  earned: false },
        { id: 'ev4', name: 'Watch Party', meta: 'Night', earned: false },
        { id: 'ev5', name: 'Driver Q&A',  meta: 'Stage', earned: false },
      ] },
  ],
};

const CHALLENGES = [
  { id: 'c1', title: 'Design a livery', tone: '#E8341C', level: 'Creative', n: 1240,
    brief: 'Reimagine a constructor’s colours for the night races. Two liveries on one car — one for day, one for the lights.' },
  { id: 'c2', title: 'Reinvent the trophy', tone: '#C99700', level: 'Design', n: 612,
    brief: 'Sketch a winner’s trophy for a street circuit. It has to survive being sprayed with sparkling grape and lifted overhead.' },
  { id: 'c3', title: 'Draw a street circuit', tone: '#1F54FF', level: 'Hard', n: 845,
    brief: 'Route a 5km circuit through your home town. Mark three overtaking zones and one corner you’d name after yourself.' },
  { id: 'c4', title: 'Pit wall playlist', tone: '#7A2BFF', level: 'Fun', n: 2310,
    brief: 'Build the ten-track playlist that gets a team through a double-stack pit stop without a single fumble.' },
  { id: 'c5', title: 'Design a helmet', tone: '#058C4F', level: 'Creative', n: 1788,
    brief: 'One helmet, one story. Design a lid that says everything about a driver before they’ve turned a wheel.' },
];

const BUCKET = [
  { id: 'b1', text: 'Watch a race trackside at Monaco', done: true },
  { id: 'b2', text: 'Hear a car at full throttle in person', done: true },
  { id: 'b3', text: 'Do a circuit track walk', done: true },
  { id: 'b4', text: 'Get a driver’s autograph', done: false },
  { id: 'b5', text: 'Experience a night race under lights', done: false },
  { id: 'b6', text: 'Visit a motorsport museum', done: false },
  { id: 'b7', text: 'Camp at a Grand Prix weekend', done: false },
  { id: 'b8', text: 'See a wet-to-dry strategy race live', done: false },
  { id: 'b9', text: 'Watch a sunrise pit-lane walk', done: false },
  { id: 'b10', text: 'Catch a podium champagne spray', done: false },
];

const BINGO = [
  'Safety car deployed', 'Rain in the forecast', 'Lock-up into turn 1', 'Driver of the Day',
  'Double-stack pit stop', 'Virtual safety car', 'Track limits deleted', 'Slow puncture',
  'Bold undercut works', 'FREE — lights out', 'Late lunge for a place', 'Radio meltdown',
  'Wet tyres gamble', 'DNF before lap 5', 'Fastest lap stolen', 'Photo-finish line',
  'Pit lane start', 'Grass cutting moment', 'Surprise podium', 'Strategy U-turn',
  'Backmarker drama', 'Red flag', 'Overtake of the day', 'Champagne shower', 'Cooldown hug',
];

Object.assign(window, { TEAMS, DRIVERS, STANDINGS, RACES, NEWS, DRINKS, RECIPES, PASSPORT, CHALLENGES, BUCKET, BINGO });
