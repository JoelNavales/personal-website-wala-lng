// All editable copy lives here so text can change without touching components.

export interface Reason {
  id: number
  title: string
  body: string
}

export interface Stop {
  id: number
  time: string
  name: string
  note: string
  tag?: string
  icon?: string
  // Coordinates are percentages relative to the SVG viewBox (0-100).
  x: number
  y: number
}

export const site = {
  name: 'A Date for My Love',
  lockLine: 'This is a private page, just for you.',
  lockSubtext: 'Just for the two of us.',
  passcode: '1027',
  clue: 'Pin sa imo secbank',
}

export const hero = {
  herName: 'Joanne Arly M Tabada',
  // The names / words that will animate in the hero typing effect (edit or add more here):
  nameTitles: [
    'Joanne Arly M Tabada',
    'MY LOVELOVE',
    'My Favorite Person',
    'My perfect girlfriend',
    'The master of Aesthetics',
    'The person who encourage me to do better',
    'My number 1 fan',
    'The most supportive person',
  ],
  line: 'In case you forgot, I love you.',
}

export const reasonsSection = {
  heading: '7 Reasons Why You should forgive me',
  subheading: '7 because 7 is my lucky number, and I want to make it up to you.',
  finalMessage:
    'I know we have little misunderstandings sometimes, but I want to make it up to you. I love you',
  forgiveButton: 'Click here to forgive me',
  thankYouHeading: 'Thank You',
  thankYouBody: 'Thank you for forgiving me. I love you.',
}

export const reasons: Reason[] = [
  { id: 1, title: 'I\'m Sorry', body: 'I know wala ta nagka sinabot but Let me make bawi.' },
  { id: 2, title: 'I Love You', body: 'I love you because you are the reason I smile every day.' },
  { id: 3, title: 'I Was Wrong', body: 'I was wrong for not understanding you and i tend to push you away.' },
  { id: 4, title: 'I Want to Make it Right', body: 'because dili ko ganahan ing-ani na permi and lisod sa akoa part na imbis kita moi kauban kita na nooy nag kuntra.' },
  { id: 5, title: 'You Mean Everything to Me', body: 'In a way that i cannot explain why nindot jud akong adlaw maka kita or makadungog lng sa imong tingog' },
  { id: 6, title: 'I Promise to Do Better', body: 'I have my short comings in our relationship but i promise to always make myself worthy of you' },
  { id: 7, title: 'I\'m the luckiest Person', body: 'For having a woman like you, whose understanding, caring, joyful, and fearless.' },
]

export const itinerary = {
  title: 'This is our Itinerary Date ',
  date: 'September 2, 2026',
}

export const availability = {
  label: 'Please see the date',
  tentativeDate: 'September 2, 2026',
  prompt: 'Does this day work for you?',
  yesLabel: "Yes, I'm free",
  noLabel: 'Not that day',
  confirmedTitle: "It's a date!",
  confirmedNote: 'Yey! I\'ll See you soon my lovelove',
  pickPrompt: 'No worries — which day works better?',
  alternatives: ['September 4, 2026', 'September 10, 2026', 'September 13, 2026', 'September 15, 2026'],
  chosenTitle: 'Then it settled.',
  chosenNote: "I'll plan everything around",
}

export const stops: Stop[] = [
  {
    id: 1,
    time: '6:00PM',
    name: 'Pick up',
    note: 'Pick up after class',
    tag: 'Starting Point',
    icon: '🚗',
    x: 22,
    y: 34,
  },
  {
    id: 2,
    time: '7:00PM',
    name: 'Sm Seaside',
    note: 'Dinner in Chillis',
    tag: 'SM Seaside Mall',
    icon: '🍽️',
    x: 46,
    y: 26,
  },
  {
    id: 3,
    time: '7:30PM',
    name: 'MoonStudio',
    note: 'Photobooth for memris',
    tag: 'SM Seaside Mall',
    icon: '📸',
    x: 58,
    y: 56,
  },
  {
    id: 4,
    time: '8:00PM',
    name: 'Starbucks Banawa',
    note: 'Coffee and Matcha Time!',
    tag: 'Banawa',
    icon: '☕',
    x: 78,
    y: 48,
  },
  {
    id: 5,
    time: '9:00PM',
    name: 'Basak San Nicholas',
    note: 'Hatod ka pauli hehe',
    tag: 'Heading Home',
    icon: '🏡',
    x: 70,
    y: 78,
  },
]

export const closing = {
  message: 'I might have short commings and mistakes, but dont forget that i will always love you in all ways. I\'ll always be the man that i promised',
  signature: 'Joel Navales',
  footer: `Made for ${hero.herName} — ${itinerary.date}`,
}

export const nav = [
  { id: 'hero', label: 'Home' },
  { id: 'reasons', label: 'Reasons' },
  { id: 'itinerary', label: 'The Day' },
  { id: 'closing', label: 'Yours' },
]
