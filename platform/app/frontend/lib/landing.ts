// All landing page copy and placeholder slots live here.
// Anything marked TODO is a draft or a gap for the Farlands team to fill.

export const hero = {
  tagline: 'Build for 100 hours. Walk to the Farlands.',
  blurb:
    'A Hack Club program for teenagers. Make your own projects, log your hours, and meet us at basecamp.', // TODO: confirm
}

export const about = {
  heading: 'What is Farlands?',
  body: [
    'Farlands is a long walk. You pick something you want to exist, and you build it, an hour at a time, until you have spent 100 hours making things.',
    'Everyone who gets there comes to basecamp: a few days outdoors with the other people who made the same walk.', // TODO: confirm wording, dates and place
  ],
}

// Swap `src` in when the real photos arrive. `label` doubles as alt text.
export type Photo = { label: string; src?: string; tilt: number; ratio: string }

export const photos: Photo[] = [
  { label: 'The Trail (video still)', tilt: -8, ratio: '16 / 10' },
  { label: 'Group photo', tilt: 4, ratio: '3 / 2' },
  { label: 'Campfire', tilt: -3, ratio: '1 / 1' },
  { label: 'The canyon', tilt: 3, ratio: '3 / 2' },
]

export const steps = [
  { title: 'Pick a project', body: 'Anything you want to make. Start one, or bring one you already have.' },
  { title: 'Build and log', body: 'Your hours are tracked with Hackatime while you work.' },
  { title: 'Reach 100 hours', body: 'Across as many projects as it takes.' },
  { title: 'Come to basecamp', body: 'TODO: one line about the trip.' },
]

export const prizes: { label: string; src?: string }[] = [
  { label: 'Prize 1' },
  { label: 'Prize 2' },
  { label: 'Prize 3' },
]

export const faq: { q: string; a?: string }[] = [
  { q: 'What can I build?', a: 'Your own projects. If you want it to exist, it counts.' }, // TODO: confirm rules
  { q: 'How are hours tracked?', a: 'Through Hackatime, which records time while you work on your project.' },
  { q: 'Who can join?' },
  { q: 'Does it cost anything?' },
  { q: 'Where and when is basecamp?' },
  { q: 'Can I work with friends?' },
]
