/**
 * Single source of truth for every Ashak Studios app.
 * Homepage, footer and every product page read from here —
 * add a new app once and it appears everywhere.
 *
 * Store links: paste the real URL when it's live.
 * `null` renders the badge as a non-clickable label (no dead "#" links).
 */

export type Category = "tools" | "games" | "trivia" | "social" | "travel" | "music";

export interface Feature {
  img: string;
  title: string;
  text: string;
  tag: string;
}

export interface App {
  slug: string;
  name: string;
  /** Short label shown on cards */
  tag: string;
  category: Category;
  /** One-liner for cards */
  desc: string;
  /** Icon used on cards & product hero (png first, jpg fallback) */
  icon: string;
  /** Extra icon path tried if the png/jpg pair is missing */
  iconAlt?: string;
  /** Product page hero */
  headline: string;
  kicker?: string;
  eyebrow?: string;
  stores: { appStore?: string | null; googlePlay?: string | null };
  trailerId?: string;
  features: Feature[];
  /** Feature images are finished posters (own background and phone): no phone frame around them */
  posters?: boolean;
  /** Two app screens for the hero; without it the first two feature images are used */
  heroShots?: string[];
  /** Wide picture under the hero */
  banner?: { img: string; alt: string };
  isNew?: boolean;
}

export const CATEGORY_LABELS: Record<Category, string> = {
  tools: "Tools",
  travel: "Travel",
  games: "Games",
  social: "Social",
  trivia: "Trivia",
  music: "Music",
};

export const apps: App[] = [
  {
    slug: "solune",
    name: "Solune",
    tag: "Music",
    category: "music",
    desc: "Draw on a dreamy sky and hear every line play as music.",
    icon: "/assets/solune-icon.png",
    headline: "Draw anything.<br/>Hear it play.",
    kicker:
      "Every line you draw becomes a melody. 27 instruments, 100 skies and 14 scales, with no music skills needed and no wrong notes.",
    eyebrow: "New release · iPhone & iPad",
    // When it's live: "https://apps.apple.com/app/id6826841875"
    stores: { appStore: null },
    isNew: true,
    features: [
      {
        img: "/assets/solune-ss-1.jpg",
        title: "Draw anything. Hear it play.",
        text: "Draw a heart, a flower, your name or a whole scene. A soft wave sweeps across the sky and plays your drawing as a melody. Higher lines play higher notes.",
        tag: "Draw & play",
      },
      {
        img: "/assets/solune-ss-2.jpg",
        title: "Even a doodle sounds beautiful",
        text: "No music lessons needed. Every note fits the scale, so there are no wrong notes. Scribble freely and Solune turns it into something worth listening to.",
        tag: "No wrong notes",
      },
      {
        img: "/assets/solune-ss-3.jpg",
        title: "27 instruments. One color each.",
        text: "Piano, saxophone, guitar, harp, kalimba, choir, cello, ney, music box, 808 and more. Pick a color, pick a sound, and one drawing becomes a whole band.",
        tag: "Instruments",
      },
      {
        img: "/assets/solune-ss-4.jpg",
        title: "Pick your sky. There are 100.",
        text: "Dusk, fog, sea, blossom, northern lights and painted clouds. Choose the sky you want to draw on, then change it whenever the mood shifts.",
        tag: "100 skies",
      },
      {
        img: "/assets/solune-ss-5.jpg",
        title: "Send a song, not a text",
        text: "Save any drawing to Photos as a video with its sound, ready for TikTok, Reels and Shorts, or send it straight to someone you love.",
        tag: "Video sharing",
      },
      {
        img: "/assets/solune-ss-6.jpg",
        title: "Play what the world draws",
        text: "Share your drawings with the Community, play what others made, like your favorites and remix them into something new.",
        tag: "Community",
      },
      {
        img: "/assets/solune-ss-7.jpg",
        title: "14 scales, from Major to Hijaz",
        text: "Major, minor, pentatonic, Dorian, Lydian and Blues, plus scales from around the world like Hijaz, Japanese In and Hirajoshi. The same line, a whole new mood.",
        tag: "Scales",
      },
      {
        img: "/assets/solune-ss-8.jpg",
        title: "Build your own instrument",
        text: "Start from any sound, give it a name, a color and one of 103 icons. It joins your instrument strip, right next to the others.",
        tag: "Custom instruments",
      },
      {
        img: "/assets/solune-ss-9.jpg",
        title: "Shape every sound",
        text: "Real knobs for the oscillators, filters, envelopes, reverb, echo and body of each instrument. Save the sounds you like and use them again.",
        tag: "Sound design",
      },
      {
        img: "/assets/solune-ss-10.jpg",
        title: "Take it into GarageBand",
        text: "Export your music as M4A or WAV audio, or as MIDI with one track per instrument, ready for GarageBand, Logic or any DAW.",
        tag: "Audio & MIDI",
      },
    ],
  },
  {
    slug: "pinora",
    name: "Pinora",
    tag: "Travel",
    category: "travel",
    desc: "Pin the places you love and turn them into walking routes.",
    icon: "/assets/pinora-icon.png",
    headline: "Pin every place<br/>you love.",
    kicker:
      "Your personal map of every place that matters. Save your favorite spots, keep your memories, and turn them into walking routes.",
    eyebrow: "Travel · iOS",
    stores: { appStore: null },
    features: [
      {
        img: "/assets/pinora-ss-1.jpg",
        title: "All your favorite spots. One map.",
        text: "Pin the restaurants, cafés, museums and views you love. Every pin is color-coded by category, so you can see at a glance where to eat, what to see and where to go next.",
        tag: "Your personal map",
      },
      {
        img: "/assets/pinora-ss-2.jpg",
        title: "Keep every memory",
        text: 'Open any place to see its address, phone number and website, then make it your own. Add your photos and write notes like "Book two weeks ahead" or "Try the cacio e pepe."',
        tag: "Photos & notes",
      },
      {
        img: "/assets/pinora-ss-3.jpg",
        title: "Turn your pins into a walking route",
        text: "Pick your stops and Pinora connects them into a walking tour through the city. Every leg of the route gets its own color, so the whole day is readable on a single map.",
        tag: "Routes",
      },
      {
        img: "/assets/pinora-ss-4.jpg",
        title: "Every stop, perfectly planned",
        text: "See each stop in order with walking distances and times between them. Follow the tour step by step and collect a stamp at every place you visit.",
        tag: "Stop by stop",
      },
      {
        img: "/assets/pinora-ss-5.jpg",
        title: "See every stop from the street",
        text: "Preview each stop with street-level Look Around imagery before you arrive, so you know exactly what you're looking for when you turn the corner.",
        tag: "Look Around",
      },
      {
        img: "/assets/pinora-ss-6.jpg",
        title: "Fly over your route in 3D",
        text: "Glide over your tour in a detailed 3D city view and get a feel for the neighborhood, one stop at a time.",
        tag: "3D flyover",
      },
      {
        img: "/assets/pinora-ss-7.jpg",
        title: "Rate every visit. Track what you spend.",
        text: "Log each visit with a date and a star rating, and record what you spent along with a price level. You'll always remember what a place was worth.",
        tag: "Visits & expenses",
      },
      {
        img: "/assets/pinora-ss-8.jpg",
        title: "Organize your places your way",
        text: "Sort everything into categories like Favorites, Food & Drink, Want to Go, Coffee, Museums & Art, Views, Been There and Nightlife, or create your own.",
        tag: "Categories",
      },
    ],
  },
  {
    slug: "pexa",
    name: "PEXA",
    tag: "AI Studio",
    category: "tools",
    desc: "Talk, create and edit images with AI.",
    icon: "/assets/pexa-icon.png",
    headline: "Imagine it.<br/>PEXA creates it.",
    kicker:
      "An AI image studio you can talk to. Describe an idea, edit your own photos with a single sentence, or restyle anything in one tap.",
    eyebrow: "PEXA 3.0 · iPhone & iPad",
    stores: { appStore: "https://apps.apple.com/us/app/pexa-image-generator-ai/id6755895572" },
    features: [
      {
        img: "/assets/pexa-v3-ss-1.jpg",
        title: "Dream it. Type it.",
        text: "Describe what you see in your head, in any language. PEXA understands lighting, mood and composition, and turns a single sentence into a detailed, high-resolution image in seconds.",
        tag: "Text to image",
      },
      {
        img: "/assets/pexa-v3-ss-2.jpg",
        title: "Edit with a sentence",
        text: "Long-press any image, or add a photo of your own, and just say what to change. Relight a portrait with neon, swap the background, change the season. Everything else stays the same.",
        tag: "Photo editing",
      },
      {
        img: "/assets/pexa-v3-ss-3.jpg",
        title: "New style, one tap away",
        text: "Turn any image into a cherry-blossom dream, a vintage photograph, a black-and-white classic and more. Pick a style and PEXA redraws the same scene in seconds.",
        tag: "Apply style",
      },
      {
        img: "/assets/pexa-v3-ss-4.jpg",
        title: "It talks back",
        text: "Not sure what to make? Just ask. PEXA knows when you want to chat and when you want an image, so you can brainstorm ideas first and say \"draw it\" when you're ready.",
        tag: "Chat & create",
      },
      {
        img: "/assets/pexa-v3-ss-5.jpg",
        title: "Your private gallery",
        text: "Every creation lands in one clean gallery on your device. Favorite the best ones, save them to Photos or share them anywhere in full quality.",
        tag: "Gallery",
      },
    ],
  },
  {
    slug: "strux",
    name: "Strux",
    tag: "Builder",
    category: "tools",
    desc: "Make your own app without coding. Describe it and AI builds it.",
    icon: "/assets/strux-v2-icon.png",
    headline: "Make your own app.<br/>No coding.",
    kicker:
      "Describe the app you want and AI builds it, or start from a template. Then change anything with a tap, right on your iPhone or iPad.",
    eyebrow: "Version 2.0 · iPhone & iPad",
    stores: {
      appStore: "https://apps.apple.com/us/app/strux-ios-app-builder/id6756887617",
    },
    posters: true,
    heroShots: ["/assets/strux-v2-hero-1.jpg", "/assets/strux-v2-hero-2.jpg"],
    banner: {
      img: "/assets/strux-v2-banner.jpg",
      alt: "A café app being edited in Strux, surrounded by photos from other apps",
    },
    features: [
      {
        img: "/assets/strux-v2-ss-1.jpg",
        title: "Your own app. No coding.",
        text: "Make an app for your café, your salon, your students or just for yourself. Strux works on your iPhone and iPad, so you don't need a computer and you never see a line of code.",
        tag: "No code",
      },
      {
        img: "/assets/strux-v2-ss-2.jpg",
        title: "Describe it. AI builds it.",
        text: "Write what you need in one sentence, in your own language. The AI Designer makes the screens, buttons, lists and photos. Then ask for changes the same way: add a page, change the colors, make it simpler.",
        tag: "AI Designer",
      },
      {
        img: "/assets/strux-v2-ss-3.jpg",
        title: "Or start from a template",
        text: "Pick one of 26 finished templates: café menu, salon booking, shop, budget, recipes, travel plan, workout, invitation and more. Change the words, photos and prices and it's yours.",
        tag: "26 templates",
      },
      {
        img: "/assets/strux-v2-ss-4.jpg",
        title: "Change anything with a tap",
        text: "Touch a photo, a word or a button and it's selected. Drag it, resize it, crop it, recolor it or swap it. What you see while you edit is exactly what you get.",
        tag: "Visual editor",
      },
      {
        img: "/assets/strux-v2-ss-5.jpg",
        title: "Try it like a real app",
        text: "Press Play and your app comes alive. Buttons work, lists remember what you add, timers run and pages open. Test an idea the moment you have it.",
        tag: "Live preview",
      },
      {
        img: "/assets/strux-v2-ss-6.jpg",
        title: "Make your logo with AI",
        text: "Choose from 30 styles, add a note or a reference photo, and get four logo ideas at once. Set the one you love as the icon of your app in Strux.",
        tag: "AI logos",
      },
    ],
  },
  {
    slug: "maxontheisland",
    name: "Max on the Island",
    tag: "Game",
    category: "games",
    desc: "Logic-based puzzle adventure with environmental mechanics.",
    icon: "/assets/maxontheisland-icon.png",
    iconAlt: "/assets/maxontheislandlogo.png",
    headline: "Max on the<br/>Island.",
    kicker:
      "Max is stranded. The island is full of mysteries, traps and puzzles. Help him escape.",
    eyebrow: "Puzzle adventure · iOS & Android",
    stores: { appStore: null, googlePlay: null },
    trailerId: "uFnMAWKRzus",
    features: [
      {
        img: "/assets/screenshot-4.png",
        title: "Play anywhere",
        text: "Tablet, phone… playable on every device. Original visuals and a user-friendly design optimized for touch controls.",
        tag: "Seamless cross-platform",
      },
      {
        img: "/assets/screenshot-3.PNG",
        title: "Escape the island",
        text: "Max is stranded. The Island is full of mysteries, traps, and puzzles. Help him escape. Every level is a new adventure.",
        tag: "Survival & logic",
      },
      {
        img: "/assets/screenshot-2.PNG",
        title: "Progress with hints",
        text: "Stuck on a puzzle? Hints point you in the right direction. Timing, reflexes, and smart decisions matter.",
        tag: "Master the mechanics",
      },
      {
        img: "/assets/screenshot-1.PNG",
        title: "Global experience",
        text: "A fantastic experience in 82 languages. Play in your native language, no matter where you are.",
        tag: "No language barriers",
      },
    ],
  },
  {
    slug: "maxonthespace",
    name: "Max on the Space",
    tag: "Game",
    category: "games",
    desc: "Physics-based puzzles in zero gravity environments.",
    icon: "/assets/maxonthespace-icon.png",
    iconAlt: "/assets/max-on-the-space-icon.png",
    headline: "Max on the<br/>Space.",
    kicker:
      "Max is adrift in the infinite void. Hop between planets, bend gravity and find the way home.",
    eyebrow: "Physics puzzler · iOS & Android",
    stores: { appStore: null, googlePlay: null },
    trailerId: "P5oZCecDsI0",
    features: [
      {
        img: "/assets/space-screenshot-4.png",
        title: "Play anywhere",
        text: "Whether on tablet or phone, the universe fits in your pocket. Experience original visuals and a user-friendly design optimized for touch.",
        tag: "Cross-platform mastery",
      },
      {
        img: "/assets/space-screenshot-3.png",
        title: "Explore the cosmos",
        text: "Max is adrift in the infinite void. Hop between planets, encounter strange aliens, and dock with mysterious shuttles. Every level is a new frontier.",
        tag: "A journey beyond stars",
      },
      {
        img: "/assets/space-screenshot-2.png",
        title: "Master gravity",
        text: "Stuck in orbit? Use smart hints to find your path. Timing, gravity mechanics, and critical decisions are key to survival.",
        tag: "Physics-based puzzles",
      },
      {
        img: "/assets/space-screenshot-1.png",
        title: "Global odyssey",
        text: "Space speaks every language. Enjoy a fully localized experience in 15 languages. Play in your native tongue.",
        tag: "No barriers",
      },
    ],
  },
  {
    slug: "imposterx",
    name: "ImposterX",
    tag: "Social",
    category: "social",
    desc: "Multiplayer social deduction and strategy platform.",
    icon: "/assets/imposterx-icon.png",
    headline: "Trust<br/>no one.",
    kicker:
      "One secret Imposter. Everyone else is Crew. Give clues, read the room, and vote them out.",
    eyebrow: "Party game · iOS & Android",
    stores: { appStore: null, googlePlay: null },
    features: [
      {
        img: "/assets/imposterx-ss-1.jpg",
        title: "Roles assigned",
        text: "One secret Imposter. The rest are Crew. The Crew gets a secret word, but the Imposter sees nothing. Let the paranoia begin.",
        tag: "Trust no one",
      },
      {
        img: "/assets/imposterx-ss-2.jpg",
        title: "Give clues",
        text: "Go around the circle. Give a one-word clue related to the secret topic. Be vague enough to hide from the Imposter, but clear enough to prove you know the word.",
        tag: "Don't reveal too much",
      },
      {
        img: "/assets/imposterx-ss-3.jpg",
        title: "Spot the fake",
        text: "The Imposter must blend in giving a clue without knowing the topic. Watch for hesitation. Listen for clues that don't quite fit.",
        tag: "Analyze behavior",
      },
      {
        img: "/assets/imposterx-ss-4.jpg",
        title: "The vote",
        text: "Discuss, accuse, and vote. If the Crew finds the Imposter, they win. If they vote out an innocent, the Imposter wins.",
        tag: "Elimination round",
      },
    ],
  },
  {
    slug: "cityguessr",
    name: "CityGuessr",
    tag: "Trivia",
    category: "trivia",
    desc: "Interactive geographic exploration using global map data.",
    icon: "/assets/cityguessr-icon.png",
    headline: "Name the city<br/>by its streets.",
    kicker:
      "Walk the streets virtually, read the signs and drop your pin. How close can you get?",
    eyebrow: "Geo trivia · iOS & Android",
    stores: { appStore: null, googlePlay: null },
    features: [
      {
        img: "/assets/cityguessr-ss-1.jpg",
        title: "Urban exploration",
        text: "Walk the streets virtually. Look at architecture, signs, and landmarks. Can you identify the city just by its vibe?",
        tag: "Street view",
      },
      {
        img: "/assets/cityguessr-ss-2.jpg",
        title: "Pinpoint precision",
        text: "Don't just guess the country. Find the exact city. Drop your pin on the map and see how close you really are.",
        tag: "Maps",
      },
      {
        img: "/assets/cityguessr-ss-3.jpg",
        title: "Unlock hints",
        text: "Lost in a concrete jungle? Use hints like License Plates, Language, or famous Landmarks to get back on track.",
        tag: "Logic",
      },
    ],
  },
  {
    slug: "countryguessr",
    name: "CountryGuessr",
    tag: "Trivia",
    category: "trivia",
    desc: "Spot the country on a real map and fill the world green.",
    icon: "/assets/countryguessr-icon.png",
    headline: "Spot it on the map.<br/>Name the country.",
    kicker:
      "Real satellite maps and every country on Earth. Pick the right name, fill your world map green and climb the global leaderboards.",
    eyebrow: "Version 3.0 · iPhone & iPad",
    stores: { appStore: "https://apps.apple.com/app/id6755329267" },
    features: [
      {
        img: "/assets/countryguessr-ss-1.jpg",
        title: "Real maps, not cartoons",
        text: "Every question is a real satellite map. A country lights up, and you pick its name from four choices. Coastlines, deserts, mountains and borders are your clues.",
        tag: "Real maps",
      },
      {
        img: "/assets/countryguessr-ss-2.jpg",
        title: "Collect all 200+ countries",
        text: "Every country you get right turns green on your world map and lands in your passport. The ones you miss come back, so you learn them for good.",
        tag: "Collect",
      },
      {
        img: "/assets/countryguessr-ss-3.jpg",
        title: "Stages of 10, from easy to tough",
        text: "Countries come in stages of ten, from the famous ones to the ones nobody remembers. Clear a stage, open a chest and move on. Every wrong answer costs a heart, so think twice.",
        tag: "Stages",
      },
      {
        img: "/assets/countryguessr-ss-4.jpg",
        title: "Boosters for the tough ones",
        text: "Stuck on a tiny island or a twin border? Remove two wrong answers with 50/50, reveal the capital, or skip the country and come back to it later.",
        tag: "Boosters",
      },
      {
        img: "/assets/countryguessr-ss-5.jpg",
        title: "Climb the global leaderboards",
        text: "Your country count goes to Game Center. See where you stand against players around the world on the all-time, monthly and daily rankings.",
        tag: "Leaderboards",
      },
      {
        img: "/assets/countryguessr-ss-6.jpg",
        title: "A new challenge every day",
        text: "Five countries a day, the same for everyone. Keep your streak alive, earn coins and share your score with friends. Play in 76 languages on iPhone and iPad.",
        tag: "Daily challenge",
      },
    ],
  },
  {
    slug: "flagguessr",
    name: "FlagGuessr",
    tag: "Trivia",
    category: "trivia",
    desc: "Visual challenge combining flag ID with map outlines.",
    icon: "/assets/flagguessr-icon.png",
    headline: "Know the flag.<br/>Name the country.",
    kicker:
      "Flags, borders and a scrambled keyboard. Turn the whole world map green.",
    eyebrow: "Flag quiz · iOS & Android",
    stores: { appStore: null, googlePlay: null },
    features: [
      {
        img: "/assets/flagguessr-ss-1.jpg",
        title: "Flag & map combo",
        text: "It's not just a flag quiz. See the country's border shape on a real map, watch the pin drop, and use the emoji flag to guess the nation.",
        tag: "Dual visuals",
      },
      {
        img: "/assets/flagguessr-ss-2.jpg",
        title: "Unscramble the name",
        text: "Test your spelling. You are given a scrambled keyboard of letters. Tap to place them in the correct order and reveal the country's name.",
        tag: "Word puzzle",
      },
      {
        img: "/assets/flagguessr-ss-3.jpg",
        title: "Smart hints",
        text: "Stuck on a tricky island nation? Use hints to reveal the correct letters in the box. Solve the puzzle without breaking your flow.",
        tag: "Lifelines",
      },
      {
        img: "/assets/flagguessr-ss-4.jpg",
        title: "Master the globe",
        text: "Track your progress as you turn the world map green. Compete on global leaderboards and complete your collection of known countries.",
        tag: "Progression",
      },
    ],
  },
  {
    slug: "wordchainx",
    name: "Word Chain X",
    tag: "Puzzle",
    category: "games",
    desc: "Cognitive flexibility through linguistic word chains.",
    icon: "/assets/wordchainx-icon.png",
    headline: "Connect the words.<br/>Break the chain.",
    kicker:
      "The next evolution of word puzzles. Challenge your vocabulary, hit multipliers, and climb the global ranks.",
    eyebrow: "Word puzzle · iOS",
    stores: { appStore: "https://apps.apple.com/us/app/word-chain-x" },
    features: [
      {
        img: "/assets/wordchain-ss-1.png",
        title: "Master the chain",
        text: "It’s not just a crossword. Every word you solve unlocks the next step in the chain. Keep your logic sharp as you navigate through progressively challenging levels.",
        tag: "Core gameplay",
      },
      {
        img: "/assets/wordchain-ss-2.png",
        title: "Hit the multipliers",
        text: "Discover hidden multiplier tiles behind the letters. Trigger x2, x5, or even x10 bonuses to skyrocket your score and dominate the daily rankings.",
        tag: "High stakes scoring",
      },
      {
        img: "/assets/wordchain-ss-3.png",
        title: "Keep the flame alive",
        text: "Consistency is key. Build your winning streak to ignite the flame. The longer you play without errors, the more rewards and prestige you earn.",
        tag: "Streak system",
      },
    ],
  },
];

export const getApp = (slug: string): App => {
  const app = apps.find((a) => a.slug === slug);
  if (!app) throw new Error(`Unknown app: ${slug}`);
  return app;
};

export const featuredApp = apps.find((a) => a.isNew) ?? apps[0];

/** White bar above the header. Set to `null` to hide it. */
export const announcement: { slug: string; title: string; text: string; cta: string } | null = {
  slug: "countryguessr",
  title: "CountryGuessr 3.0",
  text: "rebuilt from scratch with stages, boosters and a daily challenge",
  cta: "Play now",
};
