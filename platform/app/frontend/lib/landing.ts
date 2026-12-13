import camp from '@/assets/landing/photos/camp.webp'
import group from '@/assets/landing/photos/group.webp'
import rocks from '@/assets/landing/photos/rocks.webp'
import sunset from '@/assets/landing/photos/sunset.webp'

// All landing page copy and placeholder slots live here.
// Anything marked TODO is a draft or a gap for the Farlands team to fill.

export const hero = {
  // One line each on wide screens.
  tagline: ["We're hiking up the Grand Canyon,", "and you're invited!"],
  blurb: 'Work on your own projects for 100 hours, then come hike the Grand Canyon with 30 other teenagers.',
}

// The launch video. `file` is a video file's address and plays in the page's own player;
// without it, `youtubeId` embeds from YouTube. `poster` is an optional still shown before the embed plays.
export const video: { file?: string; youtubeId?: string; poster?: string } = {
  file: 'https://cdn.hackclub.com/01a24183-c112-7471-ac01-b0aa20637387/trail-test.mp4',
}

export const about = {
  heading: 'What is Farlands?',
  signoff: 'See you out there,',
  signature: 'Fiona, Manan, Kartikey, Daamin and Evan',
  photosNote: 'pics from our previous hike!',

  body: [
    'Farlands is a long walk. You pick something you want to work on and pass through different realms to bring it to reality.',
    "Once you've spent 100 hours building things, you reach the land far beyond.",
    'Everyone who gets there comes to the hike: a few days outdoors with the other people who made the same walk.',
  ],
}

// Photos without a `src` show as a gap to fill. `label` is the alt text.
export type Photo = { label: string; src?: string; tilt: number; ratio: string }

export const photos: Photo[] = [
  { label: 'Hikers climbing a pile of boulders', src: rocks, tilt: -8, ratio: '16 / 10' },
  { label: 'The group sitting on a rock above a forest', src: group, tilt: 4, ratio: '3 / 2' },
  { label: 'Hikers on a trail at sunset', src: sunset, tilt: -3, ratio: '3 / 4' },
  { label: 'Packing up camp among the pines', src: camp, tilt: 3, ratio: '16 / 9' },
]

// The four stages of the program, left to right, matching the four scenes of the pixel-art strip.
export const strip = {
  alt: 'Orpheus sets out from camp, builds at a workbench, finds a chest with Heidi, and walks to the canyon gate.',
}

export const steps = [
  { title: 'Start', body: 'Pick something you want to make. Anything.' },
  { title: 'Build', body: 'Work on it. Hackatime counts your hours as you go.' },
  { title: 'Prize', body: 'Earn prizes along the way' },
  { title: 'Travel', body: 'Hike around with 30 other teenagers' },
]

// Questions without an `a` show the holding line until their answer is written.
export const faqHolding = "We're still writing this."

export const faq: { q: string; a?: string }[] = [
  { q: 'What can I build?' },
  { q: 'How are hours tracked?' },
  { q: 'Who can join?' },
  { q: 'Does it cost anything?' },
  { q: 'Where and when is basecamp?' },
  { q: 'Can I work with friends?' },
]

// The footer: what this is, and the three places it points to.
export const footer = {
  about: [
    'Farlands is a Hack Club program for teenagers.',
    'Hack Club is a 501(c\u200c)(3) nonprofit and a network of 100k+ technical high schoolers who learn by building.',
  ],
  signs: [
    { label: 'Hack Club', href: 'https://hackclub.com', colour: 'fill-ember' },
    { label: 'Slack', href: 'https://hackclub.com/slack/', colour: 'fill-river' },
    { label: 'Hackatime', href: 'https://hackatime.hackclub.com', colour: 'fill-moss' },
  ],
}
