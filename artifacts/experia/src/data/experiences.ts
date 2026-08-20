export type ExperienceGroup = 'Trending' | 'Rising' | 'New' | 'Recommended';
export type ExperienceKind = 'Play' | 'Create' | 'Challenge' | 'Social' | 'Reflect' | 'Explore';

export type Experience = {
  id: string;
  title: string;
  description: string;
  kind: ExperienceKind;
  group: ExperienceGroup;
  duration: string;
  people: string;
  origin: string;
  accent: string;
  signal: string;
  creator: string;
  completion: number;
  saved?: boolean;
};

export const categories = ['All', 'Play', 'Create', 'Challenge', 'Social', 'Reflect', 'Local', 'Under 10 min'];

export const experiences: Experience[] = [
  {
    id: 'one-minute-museum',
    title: 'One-Minute Museum',
    description: 'Turn one ordinary object near you into a tiny exhibition with a title, a theory, and a little ceremony.',
    kind: 'Create', group: 'Trending', duration: '7 min', people: '1–3', origin: 'Lisbon, PT',
    accent: 'cyan', signal: 'Observation', creator: 'Mara K.', completion: 64, saved: true,
  },
  {
    id: 'soundtrack-stranger',
    title: 'Soundtrack a Stranger',
    description: 'Choose a passing moment, then score it with three songs that nobody else would expect.',
    kind: 'Play', group: 'Rising', duration: '12 min', people: '1', origin: 'Montreal, CA',
    accent: 'violet', signal: 'Perspective', creator: 'Jun Park', completion: 38,
  },
  {
    id: 'wrong-hand-drawing',
    title: 'Draw With Your Non-Dominant Hand',
    description: 'A low-stakes portrait prompt designed to make your inner critic lose the plot.',
    kind: 'Create', group: 'Recommended', duration: '5 min', people: '1', origin: 'Osaka, JP',
    accent: 'lime', signal: 'Playfulness', creator: 'Studio Nami', completion: 81,
  },
  {
    id: 'night-walk-atlas',
    title: 'Night Walk Atlas',
    description: 'Map five sounds, three colors, and one unanswered question from your next walk.',
    kind: 'Explore', group: 'Trending', duration: '25 min', people: '1–4', origin: 'Nairobi, KE',
    accent: 'magenta', signal: 'Curiosity', creator: 'Owen R.', completion: 52,
  },
  {
    id: 'five-ingredient-feast',
    title: 'The 5-Ingredient Feast',
    description: 'Build a generous little meal from exactly five ingredients and give it a restaurant name.',
    kind: 'Challenge', group: 'New', duration: '35 min', people: '1–5', origin: 'Naples, IT',
    accent: 'amber', signal: 'Resourcefulness', creator: 'Cucina Comune', completion: 23,
  },
  {
    id: 'future-postcard',
    title: 'Postcard From 2036',
    description: 'Write back from a future you can almost believe in. Keep it specific enough to surprise you.',
    kind: 'Reflect', group: 'Recommended', duration: '9 min', people: '1', origin: 'Melbourne, AU',
    accent: 'blue', signal: 'Imagination', creator: 'The Long Now', completion: 46,
  },
  {
    id: 'tiny-bravery',
    title: 'Tiny Acts of Bravery',
    description: 'Pick one kind, harmless thing you have been putting off. Do the smallest version today.',
    kind: 'Challenge', group: 'Rising', duration: '14 min', people: '1', origin: 'Cairo, EG',
    accent: 'red', signal: 'Momentum', creator: 'Amina S.', completion: 71,
  },
  {
    id: 'color-hunt',
    title: 'Color Hunt: Electric Blue',
    description: 'Find five surprising shades of one color in your surroundings. No photos required.',
    kind: 'Play', group: 'New', duration: '8 min', people: '1–2', origin: 'Mexico City, MX',
    accent: 'cyan', signal: 'Attention', creator: 'Field Notes Club', completion: 57,
  },
  {
    id: 'two-truths-texture',
    title: 'Two Truths, One Texture',
    description: 'Share two true stories using only a texture, a gesture, and three carefully chosen words.',
    kind: 'Social', group: 'Trending', duration: '18 min', people: '2–6', origin: 'Seoul, KR',
    accent: 'violet', signal: 'Connection', creator: 'Mina & Theo', completion: 49,
  },
  {
    id: 'better-question',
    title: 'Build a Better Question',
    description: 'Take a lazy question and sharpen it until it opens a door instead of ending a conversation.',
    kind: 'Reflect', group: 'Recommended', duration: '11 min', people: '1–4', origin: 'New York, US',
    accent: 'lime', signal: 'Depth', creator: 'Good Question Office', completion: 68,
  },
  {
    id: 'sky-study',
    title: 'The 7-Minute Sky Study',
    description: 'Look up without naming what you see. Notice movement, distance, and the shape of your attention.',
    kind: 'Reflect', group: 'Rising', duration: '7 min', people: '1', origin: 'Reykjavik, IS',
    accent: 'blue', signal: 'Presence', creator: 'North Window', completion: 34,
  },
  {
    id: 'rule-breaker',
    title: 'Make a Rule, Break a Rule',
    description: 'Invent a tiny rule for your day, follow it for an hour, then break it deliberately and compare notes.',
    kind: 'Challenge', group: 'New', duration: '60 min', people: '1–3', origin: 'Cape Town, ZA',
    accent: 'amber', signal: 'Experiment', creator: 'Milo V.', completion: 19,
  },
];