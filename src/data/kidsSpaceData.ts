export type CartoonBodyId =
  | 'sun'
  | 'mercury'
  | 'venus'
  | 'earth'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune';

export interface CartoonPlanetProfile {
  id: CartoonBodyId;
  name: string;
  nickname: string;
  tagline: string;
  accentColor: string;
  badgeBg: string;
  speechBubble: string;
  superpower: string;
  coolFact: string;
  sizeAnalogy: string;
  stats: {
    dayLength: string;
    yearLength: string;
    moons: string;
    temperature: string;
  };
}

export const CARTOON_PLANETS: CartoonPlanetProfile[] = [
  {
    id: 'sun',
    name: 'Sunny the Sun',
    nickname: 'The Giant Star Boss',
    tagline: 'Lights up every planet & keeps them in orbit',
    accentColor: '#FACC15',
    badgeBg: '#422006',
    speechBubble:
      'Hey space explorers! I’m a huge glowing ball of super-hot gas—about 1.3 million Earths could fit right inside me!',
    superpower: 'Turns hydrogen into sunshine every single second',
    coolFact:
      'Sunlight zooms through space so fast it reaches Earth in just 8 minutes and 20 seconds—even though I’m 150 million km away!',
    sizeAnalogy: 'If Sunny were a giant beach ball, Earth would be a tiny peppercorn!',
    stats: {
      dayLength: '25 Earth days',
      yearLength: '230M yrs (Milky Way)',
      moons: '8 Planets!',
      temperature: '5,500 °C surface',
    },
  },
  {
    id: 'mercury',
    name: 'Zoomy Mercury',
    nickname: 'The Speed Champion',
    tagline: 'Closest and fastest planet around the Sun',
    accentColor: '#CBD5E1',
    badgeBg: '#1E293B',
    speechBubble:
      'Whoosh! I race around the Sun in just 88 Earth days! I have no blanket of air, so my days are scorching and my nights are freezing!',
    superpower: 'Zooms around the Sun at 170,000 km per hour',
    coolFact:
      'Because I spin so slowly while racing so fast, one sunrise-to-sunrise day on Mercury actually lasts two Mercury years!',
    sizeAnalogy: 'About the size of a blueberry compared to a basketball Sun!',
    stats: {
      dayLength: '59 Earth days',
      yearLength: '88 Earth days',
      moons: '0 moons',
      temperature: '-180 °C to 430 °C',
    },
  },
  {
    id: 'venus',
    name: 'Cloudy Venus',
    nickname: 'The Backwards Spinner',
    tagline: 'Brightest planet in our night sky',
    accentColor: '#FDBA74',
    badgeBg: '#431407',
    speechBubble:
      'Guess what? I spin backwards compared to almost every other planet—so on Venus, the Sun rises in the West and sets in the East!',
    superpower: 'Thick golden clouds trap heat like a giant toaster oven',
    coolFact:
      'Even though Mercury is closer to the Sun, my thick cozy cloud blanket makes me the hottest planet in the whole Solar System!',
    sizeAnalogy: 'Almost Earth’s exact size twin—just a tiny bit smaller!',
    stats: {
      dayLength: '243 Earth days',
      yearLength: '225 Earth days',
      moons: '0 moons',
      temperature: '465 °C hot!',
    },
  },
  {
    id: 'earth',
    name: 'Captain Earth',
    nickname: 'The Blue Ocean Home',
    tagline: 'Our cozy water world with life & clouds',
    accentColor: '#38BDF8',
    badgeBg: '#082F49',
    speechBubble:
      'Welcome home! I’m in the "Goldilocks Zone"—not too hot, not too cold—just right for liquid oceans, forests, dogs, and school recess!',
    superpower: 'Invisible magnetic force-field shields us from solar storms',
    coolFact:
      'More than 70% of my surface is covered in sparkling blue oceans, and my best buddy the Moon creates our ocean tides!',
    sizeAnalogy: 'About the size of a cherry tomato next to a watermelon Jupiter!',
    stats: {
      dayLength: '24 hours',
      yearLength: '365.25 days',
      moons: '1 Moon buddy',
      temperature: '15 °C average',
    },
  },
  {
    id: 'mars',
    name: 'Rusty Mars',
    nickname: 'The Red Adventure Planet',
    tagline: 'Home to robot rovers & giant volcanoes',
    accentColor: '#FB7185',
    badgeBg: '#4C0519',
    speechBubble:
      'Howdy! My soil is full of rusty iron dust, which turns my whole sky butterscotch-pink—and robotic rovers drive around taking selfies on me!',
    superpower: 'Holds Olympus Mons, a volcano 3× taller than Mount Everest',
    coolFact:
      'If you jump on Mars, you could leap nearly 3 times higher than you can on Earth because my gravity is much gentler!',
    sizeAnalogy: 'About half as wide as Earth—like a big red marble!',
    stats: {
      dayLength: '24 hrs 37 min',
      yearLength: '687 Earth days',
      moons: '2 potato moons',
      temperature: '-65 °C chilly',
    },
  },
  {
    id: 'jupiter',
    name: 'Big Boss Jupiter',
    nickname: 'The Mega Gas Giant',
    tagline: 'Biggest planet with a 300-year storm',
    accentColor: '#F59E0B',
    badgeBg: '#451A03',
    speechBubble:
      'Boom! I’m bigger than ALL the other planets squished together twice over—and I spin so fast my day is less than 10 hours long!',
    superpower: 'My Great Red Spot is a swirling hurricane wider than Earth',
    coolFact:
      'I have no solid ground to stand on! I’m a gigantic swirling ball of hydrogen and helium clouds with 95 moons cheering me on!',
    sizeAnalogy: 'A giant watermelon next to Earth’s little cherry tomato!',
    stats: {
      dayLength: '9 hrs 55 min',
      yearLength: '11.9 Earth years',
      moons: '95 moons!',
      temperature: '-110 °C clouds',
    },
  },
  {
    id: 'saturn',
    name: 'Hula Saturn',
    nickname: 'The Ring Superstar',
    tagline: 'Twirling dazzling rings made of sparkling ice',
    accentColor: '#FDE047',
    badgeBg: '#422006',
    speechBubble:
      'Check out my hula hoops! My famous rings stretch wider than the distance from Earth to the Moon, yet they’re mostly thinner than a school gym!',
    superpower: 'So light and fluffy I would float in a giant ocean bathtub',
    coolFact:
      'My rings aren’t solid—they’re billions of sparkling snowballs, ice chunks, and moon-dust pebbles racing around my middle!',
    sizeAnalogy: 'Like a big grapefruit wearing a super-wide shiny paper plate!',
    stats: {
      dayLength: '10 hrs 33 min',
      yearLength: '29.5 Earth years',
      moons: '146 moons!',
      temperature: '-140 °C icy',
    },
  },
  {
    id: 'uranus',
    name: 'Tumbling Uranus',
    nickname: 'The Sideways Ice Roller',
    tagline: 'Rolls around the Sun completely on its side',
    accentColor: '#67E8F9',
    badgeBg: '#083344',
    speechBubble:
      'Whoa—everything looks sideways! Long ago something huge bumped me, so now I roll around the Sun like a giant mint-blue bowling ball!',
    superpower: 'Tilted 98 degrees sideways with vertical icy rings',
    coolFact:
      'Because I’m tipped sideways, each of my poles gets 42 straight years of sunshine followed by 42 straight years of winter night!',
    sizeAnalogy: 'About the size of an apple compared to Earth’s cherry tomato!',
    stats: {
      dayLength: '17 hrs 14 min',
      yearLength: '84 Earth years',
      moons: '28 moons',
      temperature: '-195 °C frosty',
    },
  },
  {
    id: 'neptune',
    name: 'Windy Neptune',
    nickname: 'The Supersonic Blue Giant',
    tagline: 'Farthest major planet with wildest winds',
    accentColor: '#60A5FA',
    badgeBg: '#172554',
    speechBubble:
      'Brrr! Hold onto your space helmet! My icy blue clouds whip around faster than fighter jets—over 2,100 km per hour!',
    superpower: 'Fastest winds anywhere in the entire Solar System',
    coolFact:
      'Scientists actually discovered me using pure math BEFORE anyone ever saw me through a telescope—just by noticing Uranus wobbled!',
    sizeAnalogy: 'Almost the same size as Uranus—a deep-blue icy apple!',
    stats: {
      dayLength: '16 hrs 6 min',
      yearLength: '165 Earth years',
      moons: '16 moons',
      temperature: '-200 °C brrr!',
    },
  },
];

export interface ComicEpisode {
  id: string;
  title: string;
  badge: string;
  accentColor: string;
  panels: {
    panelNumber: string;
    caption: string;
    speech: string;
    scene: 'daynight-spin' | 'daynight-tilt' | 'daynight-seasons' | 'rocket-push' | 'rocket-stages' | 'rocket-orbit' | 'moon-sunlight' | 'moon-orbit' | 'moon-phases';
  }[];
  takeaway: string;
}

export const COMIC_EPISODES: ComicEpisode[] = [
  {
    id: 'comic-seasons',
    title: 'Why Do We Have Day, Night & Seasons?',
    badge: 'Episode 01 · Earth Science',
    accentColor: '#38BDF8',
    panels: [
      {
        panelNumber: 'Panel 1',
        caption: 'Earth spins like a basketball on your finger every 24 hours!',
        speech: '“Sunny side = Playground time! Shady side = Bedtime!”',
        scene: 'daynight-spin',
      },
      {
        panelNumber: 'Panel 2',
        caption: 'Earth also leans slightly at a 23.5° tilt—never straight up!',
        speech: '“I keep my tilt pointed the same way all year long!”',
        scene: 'daynight-tilt',
      },
      {
        panelNumber: 'Panel 3',
        caption: 'When your half leans toward the Sun it’s Summer; leaning away is Winter!',
        speech: '“Summer in July up North means Winter down in Australia!”',
        scene: 'daynight-seasons',
      },
    ],
    takeaway:
      'Quick Lesson: Spinning gives us Day & Night (24 hours), while Earth’s 23.5° tilt orbiting the Sun gives us Spring, Summer, Autumn, and Winter!',
  },
  {
    id: 'comic-rockets',
    title: 'How Do Rockets Escape Gravity?',
    badge: 'Episode 02 · Rocket Science',
    accentColor: '#FB923C',
    panels: [
      {
        panelNumber: 'Panel 1',
        caption: 'Rockets work just like letting go of an inflated balloon!',
        speech: '“Push super-hot gas DOWN → Rocket blasts UP! (Newton’s 3rd Law!)”',
        scene: 'rocket-push',
      },
      {
        panelNumber: 'Panel 2',
        caption: 'Empty fuel tanks are heavy, so rockets drop them in stages!',
        speech: '“Bye-bye booster! Now I’m super light and way faster!”',
        scene: 'rocket-stages',
      },
      {
        panelNumber: 'Panel 3',
        caption: 'In orbit, astronauts zoom sideways at 28,000 km/h—falling AROUND Earth!',
        speech: '“Wheee! We keep curving right along with Earth’s round horizon!”',
        scene: 'rocket-orbit',
      },
    ],
    takeaway:
      'Quick Lesson: Rockets don’t push against air—they throw exhaust downward so equal and opposite thrust pushes them straight into space!',
  },
  {
    id: 'comic-moon',
    title: 'Why Does the Moon Change Shape?',
    badge: 'Episode 03 · Lunar Magic',
    accentColor: '#FACC15',
    panels: [
      {
        panelNumber: 'Panel 1',
        caption: 'The Moon doesn’t glow on its own—it acts like a giant mirror for the Sun!',
        speech: '“Half of me is ALWAYS bright, and half is ALWAYS dark!”',
        scene: 'moon-sunlight',
      },
      {
        panelNumber: 'Panel 2',
        caption: 'It takes the Moon 29.5 days to loop all the way around Earth.',
        speech: '“As I orbit, you see different slices of my sunlit face!”',
        scene: 'moon-orbit',
      },
      {
        panelNumber: 'Panel 3',
        caption: 'New Moon → Crescent → Half → Full Moon → and back again!',
        speech: '“No giant space cookie monster took a bite—just angles of sunlight!”',
        scene: 'moon-phases',
      },
    ],
    takeaway:
      'Quick Lesson: Moon phases happen because we view the Moon’s sunlit half from different angles as it orbits Earth every month!',
  },
];

export interface SpaceQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const SPACE_CADET_QUIZ: SpaceQuizQuestion[] = [
  {
    id: 'q1',
    question: 'Which planet is the HOTTEST in our Solar System—even hotter than Mercury?',
    options: ['Mars', 'Venus', 'Jupiter', 'Saturn'],
    correctIndex: 1,
    explanation:
      'Venus wins at 465 °C! Its thick carbon-dioxide clouds trap heat like a super-charged greenhouse.',
  },
  {
    id: 'q2',
    question: 'Which gas giant is so light (low density) it could float in a giant bathtub?',
    options: ['Jupiter', 'Neptune', 'Saturn', 'Uranus'],
    correctIndex: 2,
    explanation:
      'Saturn is less dense than liquid water! If you had a cosmic bathtub big enough, Saturn would bob right on top.',
  },
  {
    id: 'q3',
    question: 'How long does it take sunlight to travel from the Sun to Earth?',
    options: ['8 seconds', '8 minutes 20 seconds', '2 hours', '1 full day'],
    correctIndex: 1,
    explanation:
      'Light travels at 300,000 km per second, zooming across 150 million km to reach Earth in 8 minutes and 20 seconds!',
  },
  {
    id: 'q4',
    question: 'Which planet rolls around the Sun tipped completely on its side (98° tilt)?',
    options: ['Mercury', 'Mars', 'Uranus', 'Neptune'],
    correctIndex: 2,
    explanation:
      'Uranus rolls sideways like a bowling ball, giving its north and south poles 42-year-long summers and winters!',
  },
  {
    id: 'q5',
    question: 'What is Jupiter’s famous Great Red Spot?',
    options: [
      'A giant lava volcano',
      'A swirling storm wider than Earth',
      'A crashed asteroid',
      'A red ocean of juice',
    ],
    correctIndex: 1,
    explanation:
      'It’s an enormous anticyclonic storm that has been raging in Jupiter’s clouds for over 300 years!',
  },
  {
    id: 'q6',
    question: 'Why do astronauts float inside the International Space Station?',
    options: [
      'There is zero gravity in space',
      'Giant magnets hold them up',
      'They are continuously falling around Earth in orbit',
      'Their spacesuits are filled with helium',
    ],
    correctIndex: 2,
    explanation:
      'Earth’s gravity is still ~90% as strong at the ISS! Astronauts float because the station zooms sideways so fast it continuously falls around Earth’s curve.',
  },
];
