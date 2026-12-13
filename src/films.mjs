import { readFileSync } from 'node:fs'
import { esc, origin, video } from './layout.mjs'
import { crumb } from './guides.mjs'

const editions = [
  {
    key: 'short',
    path: 'demo/',
    label: 'Short demo',
    time: '0:32',
    duration: 'PT32S',
    headline: 'One CTA test across two pages',
    title: 'Payload CMS A/B Testing Demo | One CTA Across Two Pages',
    description:
      'Watch an editor test two booking links in Payload CMS, measure a click and publish one label across a kayak tour and its route in 32 seconds.',
    intro:
      '“Learn more” or “See tour dates”? Watch one edit change the booking link on both pages.',
  },
  {
    key: 'walkthrough',
    path: 'demo/walkthrough/',
    label: 'Walkthrough',
    time: '1:28',
    duration: 'PT1M27.5S',
    headline: 'From a saved block to a live variant',
    title: 'Payload Block Experiments Walkthrough | Test a Booking Link',
    description:
      'Follow an editor through a 50/50 CTA test in Payload Admin. Check consent, visitor assignment, exposures and the final release on both pages.',
    intro:
      'Create a variant in Payload Admin, track clicks and see what a returning visitor gets after the release.',
  },
  {
    key: 'tutorial',
    path: 'demo/tutorial/',
    label: 'Developer tutorial',
    time: '7:08',
    duration: 'PT7M8S',
    headline: 'Build a CTA test in Payload and Next.js',
    title: 'Payload CMS and Next.js A/B Testing | Developer Video Tutorial',
    description:
      'Set up Payload Block Experiments in a Next.js App Router example. Check assignment, consent and click tracking, then publish a variant across two pages.',
    intro:
      'Start with the working example. Follow a visitor from the first server render to a click in the report.',
    chapters: [
      [0, 'Check the finished test'],
      [24, 'Get the example'],
      [88, 'Initialize or inspect'],
      [136, 'Connect Payload and Next.js'],
      [213, 'Build a shared test'],
      [294, 'Verify tracking'],
      [348, 'Read the evidence'],
      [397, 'Debug and continue'],
    ],
  },
  {
    key: 'demo',
    path: 'demo/original/',
    label: 'Original demo',
    time: '1:24',
    duration: 'PT1M24.4S',
    headline: 'The original hiking tour experiment',
    title: 'Original Payload Block Experiments Demo | Hiking Tour',
    description:
      'Compare two hiking tour links on desktop and mobile in the original Payload CMS demo. See the report from 40 simulated sessions and release a variant.',
    intro:
      'This earlier recording shows the hiking tour and the results pictured in the block testing guide.',
  },
]
function jump(seconds, title) {
  const stamp = [Math.floor(seconds / 60), Math.floor(seconds % 60)]
    .map((n) => String(n).padStart(2, '0'))
    .join(':')
  return `<a href="#player" data-seek="${seconds}"><time>${stamp}</time><span>${esc(title)}</span></a>`
}
function transcript(key) {
  return readFileSync('docs/assets/' + key + '.vtt', 'utf8')
    .trim()
    .split(/\n\s*\n/)
    .slice(1)
    .map((entry) => {
      const [, range, ...words] = entry.split('\n')
      const start = range
        .split(' --> ')[0]
        .split(':')
        .reduce((n, t) => n * 60 + Number(t), 0)
      return jump(start, words.join(' '))
    })
    .join('')
}
export const films = editions.map((f) => {
  const { key, path, label, title, description, duration, chapters } = f
  const archived = key === 'demo'
  const nav = editions
    .slice(0, 3)
    .map(
      (item) =>
        `<a href="@/${item.path}"${item === f ? ' aria-current="page"' : ''}>${item.label} <span>${item.time}</span></a>`,
    )
    .join('')
  const evidence = archived
    ? 'Forty automated browser sessions generated the example results.'
    : 'Tidelark is fictional. Two selected test visitors generated four exposures and one click. Choosing B demonstrates publication. This sample cannot establish a lift.'
  const chapterList = chapters
    ? `<div class="transcript chapters"><h2>Chapters</h2>${chapters.map((c) => jump(...c)).join('')}</div>`
    : ''
  return {
    path,
    label,
    title,
    description,
    body: `<div class="wrap indexpage films">${crumb(label)}
      <h1>${f.headline}<span class="stop">.</span></h1><p class="lead">${f.intro}</p>
      <nav class="editions" aria-label="Choose a video">${nav}</nav>
      ${video(key, f.headline)}
      <div class="film-meta"><span>English captions · ${chapters ? 'Instrumental music and clicks · No narration' : 'Silent'}</span><span><a href="@/licenses/#videos">Embed and reuse</a> · <a href="@/assets/${key}.mp4" download>MP4</a> · <a href="@/assets/${key}.vtt" download>WebVTT</a></span></div>
      <p class="film-note">${evidence}</p>
      ${chapterList}<div class="transcript"><h2>Transcript</h2>${transcript(key)}</div>
      <a class="solid" href="@/guides/ab-testing-tutorial/">Run your first test</a>
      <p class="film-note">${archived ? '<a href="@/demo/">Watch the new demo</a>' : 'Recorded with Payload Block Experiments 0.3.1. AI assisted with the script and editing. <a href="@/demo/original/">Original hiking demo (1:24)</a>'}</p>
    </div>`,
    extra: {
      '@type': 'VideoObject',
      name: f.headline,
      usageInfo: origin + 'licenses/#videos',
      description,
      thumbnailUrl: origin + 'assets/' + key + '-poster.webp',
      contentUrl: origin + 'assets/' + key + '.mp4',
      duration,
      uploadDate: archived ? '2026-12-10' : '2026-12-12',
      inLanguage: 'en',
    },
  }
})
