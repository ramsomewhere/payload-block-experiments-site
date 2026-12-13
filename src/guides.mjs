import {
  code,
  install,
  source,
  release,
  version,
  fig,
  video,
  repo,
  registry,
  origin,
  esc,
} from './layout.mjs'
import { readFileSync } from 'node:fs'
import { router, storage, analytics } from './integrations.mjs'
import {
  tutorial,
  examples,
  optimization,
  comparison,
  troubleshooting,
  practice,
} from './practice.mjs'
const setup = {
  path: 'install/',
  label: 'Install Payload Block Experiments',
  title: 'Install A/B Testing in Payload CMS 3 and Next.js',
  description:
    'Add Payload Block Experiments to an existing Next.js app. Set up the official Website template, PostgreSQL or MongoDB, consent and your first A/B test.',
  intro:
    'Add A/B testing to an existing Payload CMS project. Start in the app root with a clean working tree so you can review the changes.',
  content: `${code(install + '\nnpx payload-block-experiments init\nnpx payload-block-experiments doctor')}
 <p>Use a Node.js release supported by both your Payload version and the plugin (22 or newer), React 19, TypeScript and a draft-enabled collection. The <a href="${registry}">npm package</a> supports Payload 3 from 3.94.2 and Next.js 15 from 15.4.11 or 16 from 16.4.6 within their respective major versions. Use the App Router and your existing database adapter.</p>
 <h2>What does the installer change?</h2>
 <p>Run <code>npx payload-block-experiments init --dry-run</code> to inspect the plan. The interactive installer asks before writing. It registers the plugin, creates <code>experiments.ts</code> alongside your Payload config and uses the local Payload CLI to regenerate types and the admin import map.</p>
 <p>On the official Website template, the installer connects your block renderer and marks CMS links with the <strong>Link clicked</strong> goal. Home and slug routes become dynamic. If you already use Next.js middleware or a proxy, compose <code>withBlockVisitor</code> with the existing response. Keep auth and redirects in place. Never cache personalized pages across visitors.</p>
 <h2>Prepare your database</h2><p>Check the <a href="@/guides/self-hosted/">self-hosting checklist</a> for adapter selection, database locks and a local tracking test.</p>
 <h3>PostgreSQL</h3><p>Generate a migration for your own schema and inspect the SQL before applying it in staging. The installer leaves migrations to you.</p>
 ${code('npx payload migrate:create add_block_experiments')}
 <p>After review and a backup, apply the migration with <code>npx payload migrate</code>. Avoid copying SQL from the demo app.</p>
 <h3>MongoDB</h3><p>Use a replica set with transactions enabled. Set the replica set name in the connection string or adapter settings and verify the unique indexes. A standalone server cannot guarantee atomic updates.</p>
 <h2>Using a custom layout?</h2><p>Pass the collection slug and the full path to its blocks field. This example targets a named group called <code>content</code> inside <code>articles</code>.</p>
 ${code('npx payload-block-experiments init --manual --pages articles --layout content.sections')}
 <p>Connect your Server Component to <code>renderPayloadBlocks</code> and supply your existing renderer. Follow the <a href="@/guides/nextjs-app-router/">Next.js App Router example</a>. Review the <a href="${source}docs/integration.md#custom-layouts-and-renderers">custom layout example</a> for draft previews and request headers.</p>
 <h2>Verify before you launch</h2><p>Try the <a href="@/guides/ab-testing-tutorial/">complete tutorial</a> in staging. If the numbers look wrong, <a href="@/guides/troubleshooting/">diagnose missing events</a> before activating more routes.</p><ol>
 <li>Review admin access in <code>experiments.ts</code>. Restrict mixed roles and tenant access before production.</li>
 <li>Connect your consent manager. By default, observations require a readable <code>ab-consent=yes</code> cookie on <code>/</code>. Dispatch <code>window.dispatchEvent(new Event('ab-consent-change'))</code> on opt-in. Clear the cookie on withdrawal. The separate visitor cookie can be set earlier, so review when the proxy may run.</li>
 <li>Restart Next.js and run <code>npx payload-block-experiments doctor</code>. This is a static check. Complete a <a href="@/guides/block-testing/">real block test</a> in staging and verify an exposure and conversion in the dashboard.</li></ol>
 <h2>Upgrading to 0.3.0</h2><p>Regenerate the import map and types. Page runs now store <code>sourceEventID</code>. Add it to the database even when scheduling and advanced reporting are off. Existing runs keep their click goals. Review the <a href="${release}">release notes</a> before enabling optional modules.</p>`,
}
const blocks = {
  path: 'guides/block-testing/',
  label: 'How to A/B test a block in Payload CMS',
  title: 'A/B Test a Reusable Block Across Pages in Payload CMS',
  description:
    'Split test one call to action across multiple Next.js pages. Preview variants, keep assignments consistent and release the winning block from Payload Admin.',
  intro:
    'One experiment can power several placements. Here is how to compare two booking links on a landing page and an itinerary page without duplicating the test.',
  content: `<h2>How do I A/B test a CTA button?</h2><p>Will “Find my next hike” get more visitors to open the booking page than “Explore our tours”? Keep the destination, layout and audience unchanged. Choose a click goal if the next step is what you care about. For completed bookings, use a <a href="@/guides/conversions/">server-confirmed goal</a> instead.</p>
 <h2>Create the test in a draft</h2><ol><li>After <a href="@/install/">installation</a>, open the page and save any edits. Expand the booking block and select <strong>Create experiment from this block</strong>.</li>
 <li>Keep A as the control. Edit B using the same Payload fields you use for everyday content. Choose the registered link goal and start with a 50/50 split.</li>
 <li>Save, compare the two versions on desktop and mobile, then activate the test and publish the page draft. An authenticated preview stays out of the report.</li></ol>
 ${fig('compare', 'Two hiking calls to action compared in the Payload desktop preview', 'The same landing page with two booking links. Frame from the recorded demo.')}
 <h2 id="reuse">Reuse the experiment on another page</h2><p>Open the itinerary page, add an <strong>A/B Experiment</strong> block and select the experiment you just activated. Publish the page. The visitor ID and experiment determine the assignment, so the same browser sees the same choice in both places. New browser profiles can receive either version.</p>
 <p>Test it in a private browser. Allow analytics, view one placement, follow the link and open the other page. Check that the labels agree. A consenting visitor who sees both placements can produce two exposures and still count as one visitor.</p>
 <h2>Read the report and release a winner</h2><p>Open <strong>Experiment results</strong> and refresh. Check the units on each rate before comparing. In the <a href="@/demo/">recorded example</a>, 40 simulated visitors produced 41 visible exposures. Those values demonstrate how counting works.</p>
 ${fig('results', 'Forty simulated visitors, 41 visible exposures and 15 conversions in the example', 'Demo traffic from automated browser sessions. These numbers do not establish a winner.')}
 <p>Review <a href="@/guides/statistics/">the evidence</a> and the linked pages. Choose <strong>Finish and choose winner</strong> to serve the winning variant on each linked page at the next request. Converting it to a regular block detaches only that placement. See the <a href="${source}EDITOR-GUIDE.md">editor guide</a> for release history and rollback.</p>`,
}
const pages = {
  path: 'guides/page-testing/',
  label: 'Full-page A/B testing in Next.js',
  title: 'Full-Page A/B Testing with Payload CMS and Next.js',
  description:
    'Compare complete landing pages with Payload CMS. Register page runs, serve a consistent variant and schedule your traffic without releasing a winner automatically.',
  intro:
    'Use a page experiment when navigation, layout and content change together. If only one button changes, a reusable block test is easier to interpret.',
  content: `<h2>Enable native page variants</h2><p>Page testing is optional. After the <a href="@/install/">base setup</a>, register page authoring, persisted page runs and block testing in that order. This configuration excerpt assumes your existing options include permissions, goals, identity, consent and the database lock.</p>
 ${code("import { blockExperiments, pageExperiments, pageExperimentRuns } from 'payload-block-experiments'\n\nconst plugins = [\n  pageExperiments(options),\n  pageExperimentRuns(options),\n  blockExperiments(options),\n]")}
 <p>Regenerate types and the import map, then review the database migration. Connect published page routing, canonical URLs, visitor assignment and cache invalidation. The <a href="${source}middleware.ts">example middleware</a> and <a href="${source}example/site-page.tsx">server renderer</a> show how the demo passes the active run into the page and records visible exposures.</p>
 <h2>How do I split test a Next.js landing page?</h2><p>For example, compare a tour page with the itinerary first against one with the booking form first. Keep the campaign URL and the confirmed booking goal the same. Serve the selected layout at the original URL and use it as the canonical for both versions. Check the rendered HTML, page metadata and social previews on both paths through your <a href="@/guides/nextjs-app-router/">App Router setup</a>.</p>
 <p>Keep personalized responses private. After activating, pausing or finishing a run, invalidate the original route and purge stale public cache entries. Verify that a new browser sees the released layout after the run ends.</p>
 <h2>Start from the original page</h2><p>Create a variant, edit it with native fields and publish it. Choose the traffic allocation, a goal and an attribution window from 1 to 90 days. Review both pages first. A run freezes the allocation and locks enrolled pages against edits until it finishes.</p>
 ${fig('page-runs', 'Page experiment results and traffic controls in Payload Admin', 'A demo run with a 50/50 allocation. One visitor is too little data to choose a winner.')}
 <h2>Schedule the start and end</h2><p>Set <code>scheduling: true</code> on both <code>blockExperiments</code> and <code>pageExperimentRuns</code>. Migrate the private schedule collection. Call <code>runExperimentSchedules(payload)</code> from a trusted job every minute. The worker checks permissions and reviewed versions again.</p>
 <p>In <strong>Schedule traffic</strong>, check your time zone and choose a start or end. The first worker check after the end pauses traffic and returns visitors to the control. If the schedule says <strong>Review required</strong>, check the live state immediately. A blocked pause can leave traffic active.</p>
 <p>Compare <a href="@/guides/conversions/">confirmed conversions</a> and choose a winner manually. Consult the <a href="${source}docs/page-experiment-runs.md">page-run API</a> and <a href="${source}docs/scheduling.md">worker example</a> for production setup.</p>`,
}
const goals = {
  path: 'guides/conversions/',
  label: 'How to track conversions in Payload CMS',
  title: 'Payload CMS Conversion Tracking | Clicks and Business Goals',
  description:
    'Track CTA clicks and server-confirmed bookings in Payload CMS. Choose a goal, record a business event and check conversion attribution for block and page tests.',
  intro:
    'A click answers “Did someone follow the link?” A confirmed conversion answers “Did the booking go through?” Choose the event that matches your decision before you start.',
  content: `<p>Before wiring events, <a href="@/guides/conversion-optimization/">decide which outcome should drive your release</a>.</p><h2>Measure a click</h2><p>Register the goal in your plugin options. On a custom site, give the actual button or link the same key. The Website installer already wires a goal called <code>link-click</code> to CMS links.</p>
 ${code('<a href="/book" data-ab-goal="link-click">Book a tour</a>')}
 <p>Verify consent and a visible exposure before testing the click. A visitor can receive a variant and never scroll far enough to see the block.</p>
 <h2>Record a successful booking</h2><p>Register a goal with <code>source: 'business'</code> and the value <code>booking-confirmed</code>. In a trusted success handler, pass the original Payload request, plugin options and a stable event identity to the helper for your test type.</p>
 ${code("import { recordPageBusinessGoal } from 'payload-block-experiments/goals'\n\nawait recordPageBusinessGoal(req, options, {\n  goal: 'booking-confirmed',\n  eventID: 'booking-' + booking.id,\n  occurredAt: booking.confirmedAt.toISOString(),\n})")}
 <p>This example applies to <a href="@/guides/page-testing/">full-page runs</a>. Use <code>recordBusinessGoal</code> for blocks. Resolve the tenant from trusted state for scoped experiments. Reuse the original ID and timestamp on retries. Avoid sending email addresses or raw customer data.</p>
 <p>A page conversion needs consent, the same visitor and goal, an active run, and an eligible exposure inside its attribution window. It counts once per visitor per run. Paused and finished runs stop accepting conversions. See the <a href="${source}example/demo-requests.ts">working Payload collection hook</a>.</p>
 <h2>Can I use GA4 or PostHog?</h2><p>Yes. The plugin stores results locally. To forward events, set <code>options.analytics</code> to <code>ga4Analytics</code> or <code>postHogAnalytics</code>. Use <code>combineAnalytics</code> for both and run <code>flushAnalytics</code> on a schedule. Keep provider secrets on the server.</p>
 <p>Test the events <code>experiment_exposure</code> and <code>experiment_conversion</code> in a staging property. Delivery can retry after an interruption. Use persistent receipts and stable event IDs to reduce duplicates. Follow the <a href="@/guides/analytics/">GA4 and PostHog setup guide</a> for regions, identities and delivery limits.</p>`,
}
const stats = {
  path: 'guides/statistics/',
  label: 'How to read an A/B test in Payload',
  title: 'A/B Test Statistics for Payload CMS | Sample Size and SRM',
  description:
    'Understand assignment, exposure, conversion rates, lift and sample ratio mismatch. Learn when to use optional sequential statistics in Payload Block Experiments.',
  intro:
    'Start with the denominator. The basic report describes visitors who saw content. Advanced reporting follows consenting visitors from their first assignment, even if the block stays below the fold.',
  content: `<h2>Read the difference in rates</h2><p>Suppose 100 of 1,000 visitors converted on A and 120 of 1,000 converted on B. The rates are 10% and 12%. The change is 2 percentage points, or 20% relative lift. This example illustrates the calculation. It does not establish that B will perform better.</p>
 <h2>Plan before launching</h2><p>Start with the <a href="@/guides/ab-testing-best-practices/">worked example for equal and uneven traffic splits</a>.</p><p>Use the <a href="@/calculator/">sample size calculator</a> to estimate the traffic needed for a meaningful difference. Define your goal, attribution window and decision rule before activating traffic. A fixed-horizon plan assumes a scheduled analysis. Checking an ordinary 95% interval repeatedly can increase false positives.</p>
 <h2>Enable the advanced report</h2><p>Set <code>advancedStatistics: true</code> on the block plugin and any page runs using it. Apply schema changes and use a fresh experiment. The Next.js block helper logs first assignments. A custom renderer or page run needs its own call to <code>collectAssignments</code>. Historical exposure counts alone cannot recover unseen assignments.</p>
 ${fig('statistics', 'Advanced report with a waiting message, assignment table, daily charts and sample planner', 'A new demo experiment. The first visitor is still in the seven-day conversion window.')}
 <h2>Check allocation and follow-up</h2><p>The sample ratio mismatch check (SRM) compares assignments with planned traffic. The panel waits for at least five expected assignments per allocated arm and flags a sequential p-value of 0.01 or less. Investigate consent timing, routing and duplicate identifiers before acting on a flagged test.</p>
 <p>Sequential intervals compare only visitors who have completed follow-up. The method accounts for repeated looks and allocated arms under stable sampling assumptions. An interval spanning zero leaves the direction uncertain. A pause can interrupt follow-up, even when a calendar later shows the full window has elapsed.</p>
 <p>Use the daily charts and device, campaign and locale segments to form new hypotheses. The overall confidence guarantee does not cover those exploratory slices. See the <a href="${source}docs/advanced-statistics.md">methodology and assumptions</a>.</p>`,
}
const compare = {
  path: 'guides/choosing-a-test/',
  label: 'Block test, page test or feature flag?',
  title: 'Choosing an A/B Testing Approach for Payload CMS',
  description:
    'Compare reusable block experiments, full-page tests and application feature flags in Next.js. Choose a setup based on editorial control, traffic and conversion goals.',
  intro:
    'Start with the smallest change that answers your question. The right unit determines who edits the variants, where they appear and how you release the result.',
  content: `<h2>Which A/B testing plugin fits my Payload CMS site?</h2>
 <p>Check how your team publishes changes. If one CTA appears on several pages, try changing it once, previewing both versions and releasing the result to every placement. If all your traffic goes to a single landing page, test a complete layout instead.</p>
 <p>For a self-hosted project, check <a href="@/guides/self-hosted/">database requirements</a> and where conversions are recorded. For a headless CMS with a separate frontend, plan who owns visitor assignment and how the frontend passes consent. The <a href="@/guides/nextjs-app-router/">Next.js example</a> shows the boundary between the CMS and React.</p>
 <p>Choosing a package? <a href="@/compare/">Compare the documented workflows of three Payload CMS plugins</a>.</p><h2>Compare the three approaches</h2><div class="table-wrap" role="region" aria-label="Comparison of testing approaches" tabindex="0"><table><thead><tr><th>Change</th><th>Best fit</th><th>Release path</th></tr></thead><tbody><tr><td>One CTA used across a site</td><td>Reusable block</td><td>Apply one winner to linked pages</td></tr><tr><td>A new landing page layout</td><td>Full-page run</td><td>Choose a published page</td></tr><tr><td>A different checkout algorithm</td><td>Application feature flag</td><td>Manage the rollout in application code or a flag service</td></tr></tbody></table></div>
 <h2>When does a reusable block work best?</h2><p>Imagine promoting one course on the homepage and three article pages. You want one consistent headline for each visitor. A <a href="@/guides/block-testing/">shared experiment</a> keeps all four placements together. Separate tests would answer four separate questions and could show different headlines to the same person.</p>
 <h2>When should I test the whole page?</h2><p>Use a <a href="@/guides/page-testing/">page run</a> when the order of sections, hero and call to action all change. You learn which complete layout performs better. You cannot attribute the result to one headline in isolation.</p>
 <h2>When would I use another tool?</h2><p>For pricing logic, backend behavior or gradual infrastructure rollouts, use an application flag system. Payload Block Experiments focuses on content an editor can review and publish. If your team already has flag infrastructure, decide which system owns assignment before combining them.</p>
 <p>For content experiments, choose a <a href="@/guides/conversions/">conversion goal</a> and check <a href="@/calculator/">how much traffic you need</a> before splitting visitors.</p>`,
}
export const articles = [
  tutorial,
  setup,
  examples,
  blocks,
  pages,
  router,
  storage,
  goals,
  optimization,
  analytics,
  practice,
  stats,
  compare,
  comparison,
  troubleshooting,
]
export const crumb = (label, sub = false) =>
  `<nav class="crumb" aria-label="Breadcrumb"><a href="@/">Home</a> / ${sub ? '<a href="@/guides/">Guides</a> / ' : ''}<span>${label}</span></nav>`
export const links = articles
  .map((a) => `<a href="@/${a.path}">${a.label}</a>`)
  .join('')
export const guides = {
  path: 'guides/',
  label: 'Guides',
  extra: {
    '@type': 'ItemList',
    itemListElement: articles.map(({ path, label }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: label,
      url: origin + path,
    })),
  },
  title: 'Payload CMS A/B Testing Guides | Payload Block Experiments',
  description:
    'Practical tutorials on using Payload Block Experiments with Next.js. Install the plugin, test a reusable block, compare pages and measure conversions.',
  body: `<div class="wrap indexpage">${crumb('Guides')}<h1>A/B testing guides<span class="stop">.</span></h1><p class="lead">Follow your first experiment from installation to a release, or jump to the question you’re working on.</p><div class="directory">${articles.map((a) => `<a href="@/${a.path}"><h2>${a.label}</h2><p>${a.description}</p></a>`).join('')}</div></div>`,
}
export function article(a) {
  return {
    ...a,
    article: true,
    body: `<div class="wrap reading">${crumb(a.path === 'install/' ? 'Installation' : a.label, a.path.startsWith('guides/'))}<div class="article-grid"><article class="doc"><h1>${a.label}<span class="stop">${a.label.endsWith('?') ? '' : '.'}</span></h1><p class="lead">${a.intro}</p>${a.content}
 <div class="article-end"><p>Payload Block Experiments <a href="${release}">v${version}</a> · <a href="${repo}/issues">Report an issue</a></p><a class="solid" href="${a === setup ? '@/guides/block-testing/' : '@/install/'}">${a === setup ? 'Run your first test' : 'Install the plugin'}</a></div></article><aside><strong>Guides</strong><nav aria-label="Other guides">${links.replace('href="@/' + a.path + '"', 'aria-current="page" href="@/' + a.path + '"')}</nav><a href="@/calculator/">Sample size calculator</a><a href="@/demo/">Watch the demo</a></aside></div></div>`,
  }
}
const transcript = readFileSync('docs/assets/demo.vtt', 'utf8')
  .trim()
  .split(/\n\s*\n/)
  .slice(1)
  .map((entry) => {
    const [id, range, ...words] = entry.split('\n')
    return (
      '<p><time>' +
      range.slice(3, 8) +
      '</time><span>' +
      esc(words.join(' ')) +
      '</span></p>'
    )
  })
  .join('')
export const demo = {
  path: 'demo/',
  label: 'Product demo',
  title: 'Payload Block Experiments Demo | From Block to Winner',
  description:
    'Watch an 84-second Payload CMS A/B testing walkthrough. Compare two booking links, reuse a block, examine demo traffic and release a winner across pages.',
  body: `<div class="wrap indexpage">${crumb('Demo')}<h1>See a block test in action<span class="stop">.</span></h1><p class="lead">Watch a real Payload Admin session. Forty automated browser sessions generated the example results.</p>${video}<div class="transcript"><h2>Transcript</h2>${transcript}</div><a class="solid" href="@/install/">Install the plugin</a></div>`,
  extra: {
    '@type': 'VideoObject',
    name: 'Payload Block Experiments demo',
    description:
      'Run a booking link experiment in Payload, compare variants and release a winner.',
    thumbnailUrl: origin + 'assets/demo-poster.webp',
    contentUrl: origin + 'assets/demo.mp4',
    duration: 'PT1M24S',
    uploadDate: '2026-12-10',
    inLanguage: 'en',
  },
}
