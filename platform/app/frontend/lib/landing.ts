import camp from '@/assets/landing/photos/camp.webp'
import group from '@/assets/landing/photos/group.webp'
import rocks from '@/assets/landing/photos/rocks.webp'
import sunset from '@/assets/landing/photos/sunset.webp'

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
  signature: 'Fiona, Manan, Kartikey, Daamin and Evan',
  photosNote: 'pics from our previous hike!',

  body: [
    'Farlands is a long walk. You pick something you want to exist, and you build it, an hour at a time, until you have spent 100 hours making things.',
    'Everyone who gets there comes to basecamp: a few days outdoors with the other people who made the same walk.', // TODO: confirm wording, dates and place
  ],
}

// Photos without a `src` show as a gap to fill. `label` doubles as alt text.
export type Photo = { label: string; src?: string; tilt: number; ratio: string }

export const photos: Photo[] = [
  { label: 'Hikers climbing a pile of boulders', src: rocks, tilt: -8, ratio: '16 / 10' },
  { label: 'The group sitting on a rock above a forest', src: group, tilt: 4, ratio: '3 / 2' },
  { label: 'Hikers on a trail at sunset', src: sunset, tilt: -3, ratio: '3 / 4' },
  { label: 'Packing up camp among the pines', src: camp, tilt: 3, ratio: '16 / 9' },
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

export const faq: { q: string; a?: string }[] = [
  { q: 'What can I build?', a: 'Your own projects. If you want it to exist, it counts.' }, // TODO: confirm rules
  { q: 'How are hours tracked?', a: 'Through Hackatime, which records time while you work on your project.' },
  { q: 'Who can join?' },
  { q: 'Does it cost anything?' },
  { q: 'Where and when is basecamp?' },
  { q: 'Can I work with friends?' },
]

// The footer: who Hack Club is, and where to go next.
export type FooterLink = { label: string; href: string }

export const footer: { columns: { title: string; links: FooterLink[] }[]; proof: FooterLink[]; press: FooterLink[]; watch: FooterLink } = {
  columns: [
    {
      title: 'Farlands',
      links: [
        { label: 'Sign up', href: '#top' },
        { label: 'Watch the video', href: '#video' },
        { label: 'The walk', href: '#walk' },
        { label: 'Questions', href: '#faq' },
      ],
    },
    {
      title: 'Hack Club',
      links: [
        { label: 'Philosophy', href: 'https://hackclub.com/philosophy/' },
        { label: 'Our Team & Board', href: 'https://hackclub.com/team/' },
        { label: 'Branding', href: 'https://hackclub.com/brand/' },
        { label: 'Donate', href: 'https://hackclub.com/philanthropy/' },
      ],
    },
    {
      title: 'Community',
      links: [
        { label: 'Join our Slack', href: 'https://hackclub.com/slack/' },
        { label: 'Clubs', href: 'https://hackclub.com/clubs/' },
        { label: 'Hackathons', href: 'https://hackathons.hackclub.com/' },
        { label: 'Community Events', href: 'https://events.hackclub.com/' },
        { label: 'Jams', href: 'https://jams.hackclub.com/' },
        { label: 'Workshops', href: 'https://workshops.hackclub.com/' },
      ],
    },
    {
      title: 'Fine print',
      links: [
        { label: 'Code of Conduct', href: 'https://hackclub.com/conduct/' },
        { label: 'Privacy Policy', href: 'https://hackclub.com/privacy-and-terms' },
      ],
    },
  ],
  proof: [
    { label: 'sent 30 teen hackers hiking the Pacific Crest Trail', href: 'https://www.youtube.com/watch?v=ufMUJ9D1fi8' },
    { label: 'hosted a hackathon for the worst ideas', href: 'https://www.youtube.com/watch?v=8iM1W8kXrQA' },
    { label: 'ran the largest hardware hackathon at GitHub HQ', href: 'https://www.youtube.com/watch?v=kaEFv7e49mo' },
  ],
  press: [
    { label: 'The Wall Street Journal', href: 'https://www.wsj.com/articles/teen-hackers-try-to-convince-parents-they-are-up-to-good-11569922200' },
    { label: 'CBS News', href: 'https://www.cbsnews.com/sanfrancisco/news/hack-club-hosts-teen-coders-san-francisco/' },
    { label: 'NASA.gov', href: 'https://www.nasa.gov/learning-resources/space-out-this-summer-with-variety-of-nasa-stem-activities/' },
  ],
  watch: { label: 'on stage with AMD CEO Lisa Su at CES', href: 'https://www.youtube.com/live/UbfAhFxDomE?t=7033' },
}
