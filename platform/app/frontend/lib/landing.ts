// All landing page copy and content slots live here.
// Everything is a draft for the Farlands team to correct; TODO marks the known gaps.

// How far the Far Lands are from spawn. The walk counter climbs to this as you scroll.
export const FAR_LANDS = 12_550_821

export const hero = {
  hello: 'hey! build your own projects for 100 hours, then come hang out with us at basecamp.',
  who: 'Farlands is a Hack Club program for teenagers.',
}

// Set `youtubeId` when the launch video is up. `poster` is an optional still shown before it plays.
export const video: { youtubeId?: string; poster?: string } = {}

export const letter = {
  greeting: 'Hey,',
  body: [
    'Farlands works like this. You build your own projects, whatever you actually want to make, and Hackatime keeps track of the hours.',
    'When you hit 100 hours, you are coming to basecamp: a few days in a US national park with everyone else who made it.', // TODO: confirm what can be said about basecamp
    'That is the whole thing.',
  ],
  signoff: 'See you out there,',
  signature: 'the Farlands crew', // TODO: real names
}

// Add `src` when the real photos arrive. `label` doubles as alt text.
export type Photo = { label: string; src?: string; tilt: number; ratio: string }

export const photos: Photo[] = [
  { label: 'The Trail', tilt: -5, ratio: '16 / 10' },
  { label: 'Group photo', tilt: 3, ratio: '3 / 2' },
  { label: 'Campfire', tilt: -2, ratio: '1 / 1' },
  { label: 'The canyon', tilt: 2, ratio: '3 / 2' },
]

// The four stages of the program, left to right, matching the pixel-art strip.
// Set `strip.src` once the art exists: one wide image in four equal parts.
export const strip: { src?: string; alt: string } = {
  alt: 'The walk, from the first block to basecamp',
}

export const steps = [
  { title: 'Start', body: 'Sign up and pick a project.' },
  { title: 'Build', body: 'Hackatime tracks your hours while you work.' },
  { title: 'Prize', body: 'Pick up prizes along the way.' }, // TODO: confirm
  { title: 'Travel', body: 'Hit 100 hours and come to basecamp.' },
]

export const prizes: { label: string; src?: string }[] = [] // TODO: add prizes; the section hides while this is empty

export const faq: { q: string; a: string }[] = [
  { q: 'What can I build?', a: 'Your own projects. If you want it to exist, it counts.' }, // TODO: confirm rules
  { q: 'How are hours tracked?', a: 'With Hackatime, which records time while you work on your project.' },
  // TODO: who can join, cost, where and when basecamp is, working with friends
]
