// All landing page copy and placeholder slots live here.
// Anything marked TODO is a draft or a gap for the Farlands team to fill.

export const hero = {
  tagline: 'Build for 100 hours. Walk to the Farlands.',
  blurb:
    'A Hack Club program for teenagers. Make your own projects, log your hours, and meet us at basecamp.', // TODO: confirm
}

// Set `youtubeId` when the launch video is up. `poster` is an optional still shown before it plays.
export const video: { youtubeId?: string; poster?: string; caption: string } = {
  caption: 'the launch video',
}

export const about = {
  heading: 'What is Farlands?',
  signoff: 'See you out there,', // TODO: confirm
  signature: 'the Farlands crew', // TODO: names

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

// The four stages of the program, left to right, matching the pixel-art strip.
// Set `strip.src` once the art exists; it should be one wide image split into four equal parts.
export const strip: { src?: string; alt: string } = {
  alt: 'The walk, from the first block to basecamp',
}

export const steps = [
  { title: 'Start', body: 'Pick something you want to make. Anything.' },
  { title: 'Build', body: 'Work on it. Hackatime counts your hours as you go.' },
  { title: 'Prize', body: 'TODO: one line about prizes along the way.' },
  { title: 'Travel', body: 'TODO: one line about the trip at 100 hours.' },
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
