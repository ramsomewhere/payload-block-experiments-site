import {
  name,
  release,
  version,
  registry,
  install,
  code,
  watch,
  icon,
  repo,
} from './layout.mjs'
const stack = [
  ['payloadcms', 'Payload'],
  ['nextdotjs', 'Next.js'],
  ['react', 'React'],
  ['postgresql', 'PostgreSQL'],
  ['mongodb', 'MongoDB'],
]
const features = [
  [
    'compare',
    'Compare two versions of a block',
    'Start with a block on an existing page. Edit each version with your usual Payload fields, then preview them side by side on desktop or mobile.',
    'Two versions of the Alps booking link in Payload’s comparison view',
    'guides/block-testing/',
    'Test a reusable block',
  ],
  [
    'create',
    'Run the same test across pages',
    'Add the experiment to another page. A returning visitor keeps the same variant across every placement. When you choose a winner, every linked page picks it up.',
    'The Create experiment from this block button in a Payload layout',
    'guides/block-testing/#reuse',
    'Reuse an experiment',
  ],
  [
    'results',
    'Measure the outcome that matters',
    'Record a click or wait for a successful signup, booking or purchase on the server. See exposures, converted visitors and lift in Payload Admin.',
    'Payload results from 40 automated demo sessions showing the two variants',
    'guides/conversions/',
    'Set up conversions',
  ],
  [
    'page-runs',
    'Try a different page layout',
    'Compare two complete landing pages under the same public URL. Schedule traffic, pause a run or release the selected page from the original document.',
    'Payload page run with a visitor conversion report and traffic controls',
    'guides/page-testing/',
    'Test a full page',
  ],
]
export const faq = [
  [
    'Can I install this in an existing Payload project?',
    'Yes. Start with a draft-enabled Payload 3 collection and a Next.js App Router site. The installer recognizes the official Website template. For custom layouts you can preview the edits and connect your own renderer.',
    'install/',
    'Read the installation guide',
  ],
  [
    'Is the plugin free and self-hosted?',
    'Yes. Payload Block Experiments uses the MIT license. You run the plugin in your Next.js app and store experiment data in PostgreSQL or a MongoDB replica set. No separate analytics subscription is required.',
    'guides/self-hosted/',
    'Compare database requirements',
  ],
  [
    'How does a visitor keep the same variant?',
    'The middleware assigns a pseudonymous visitor ID. The same ID and experiment produce a consistent choice across linked blocks. Clearing cookies or switching browsers can create a new assignment.',
    'guides/nextjs-app-router/',
    'See how assignment works',
  ],
  [
    'Can I track conversions without Google Analytics?',
    'Yes. Your own database stores consented observations. Choose a link click or record a confirmed event in your backend. GA4, PostHog and Segment are optional destinations.',
    'guides/conversions/',
    'Explore conversion tracking',
  ],
  [
    'Do I need the advanced statistics module?',
    'No. Start with the standard report. Enable advanced statistics before a new test if you want sequential intervals, allocation checks, daily charts and segments.',
    'guides/statistics/',
    'Understand the reports',
  ],
]
export const hero = `<section class="wrap hero">
 <div class="hero-text"><h1>A/B testing for<br>Payload CMS<span class="stop">.</span></h1>
 <p>Test one block across multiple pages or compare entire Next.js layouts. Track conversions and release the winner in Payload Admin.</p>
 <div class="install-line">${code(install, true)}</div>
 <div class="subactions">${watch}<i></i><a href="@/install/">${icon('book')}Setup guide</a></div></div>
 <div class="visual" aria-hidden="true"><span></span><span></span><span></span><span></span><img width="1402" height="1122" fetchpriority="high" alt="" src="@/assets/keys.webp"></div>
</section>
<div class="tech"><div class="wrap logos"><span>Works with</span>${stack.map(([key, n]) => `<div>${icon(key)}${n}</div>`).join('')}</div></div>`
export const home = {
  path: '',
  label: name,
  title: 'Payload CMS A/B Testing Plugin | Payload Block Experiments',
  description:
    'Install the open-source A/B testing plugin for Payload CMS. Test reusable blocks and full pages in Next.js and track conversions with PostgreSQL or MongoDB.',
  body:
    hero +
    `
<section class="wrap feature section" id="how-it-works"><h2>One experiment, <br>every linked page<span class="stop">.</span></h2>
 <div class="feature-grid"><div class="steps">${features.map(([key, title, text, alt, path, link], i) => `<details ${i === 0 ? 'open' : ''} data-feature="${i}"><summary>${title}${icon('plus')}</summary><p>${text}</p><a class="textlink" href="@/${path}">${link}</a></details>`).join('')}</div>
 <div class="proof">${features.map(([key, title, text, alt], i) => `<figure ${i ? 'hidden' : ''}><a href="@/assets/${key}.webp" aria-label="Enlarge screenshot"><img src="@/assets/${key}.webp" width="${i === 3 ? 1160 : 1440}" height="${i === 3 ? 930 : 690}" alt="${alt}" loading="lazy"></a><figcaption>Payload Admin · ${i > 1 ? 'Demo data' : 'Example project'}</figcaption></figure>`).join('')}</div></div></section>
<section class="start" id="install"><div class="wrap section duo"><div><h2>Install the plugin<span class="stop">.</span></h2><p>Start at the root of your Payload project. Follow the <a href="@/guides/ab-testing-tutorial/"><u>step-by-step tutorial</u></a> or try the <a href="@/examples/"><u>working examples</u></a>.</p>
 <a class="textlink" href="@/install/">Installation and database setup</a></div>
 <div class="managers"><div class="switch">${['npm', 'pnpm', 'yarn'].map((n, i) => `<button data-pm="${n}" aria-pressed="${i === 0}">${n}</button>`).join('')}</div>
 ${code(install + '\nnpx payload-block-experiments init\nnpx payload-block-experiments doctor')}
 <div class="versions"><a href="${release}">v${version}</a> · Node.js 22+ · Payload 3 · React 19</div></div></div></section>
<section class="wrap section duo questions" id="faq"><div><h2>Common questions<span class="stop">.</span></h2><p>Payload Block Experiments is an open-source A/B testing plugin for Payload CMS and Next.js. <a href="@/guides/choosing-a-test/"><u>Compare block tests, page tests and feature flags</u></a>.</p><a href="@/guides/" class="textlink">Browse all guides</a></div>
 <div class="steps">${faq.map(([q, a, url, l]) => `<details><summary>${q}${icon('plus')}</summary><p>${a}</p><a class="textlink" href="${url.startsWith('https:') ? url : '@/' + url}">${l}</a></details>`).join('')}</div></section>`,
  extra: {
    '@type': 'FAQPage',
    mainEntity: faq.map(([name, text]) => ({
      '@type': 'Question',
      name,
      acceptedAnswer: { '@type': 'Answer', text },
    })),
  },
}
