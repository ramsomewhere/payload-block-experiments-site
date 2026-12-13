import { code, repo, source } from './layout.mjs'

const demo = repo + '/tree/main/example'
const exampleTest = repo + '/blob/main/tests/example.spec.ts'
export const tutorial = {
  path: 'guides/ab-testing-tutorial/',
  label: 'How to implement A/B testing in Payload CMS and Next.js',
  title: 'Payload CMS A/B Testing Tutorial | Next.js from Setup to Release',
  description:
    'Run your first Payload CMS A/B test in Next.js. Install the plugin, change a CTA, verify consent and conversions, then publish a winner across two pages.',
  intro:
    'Start with one question. Does “Check availability” get more visitors to open the booking page than “Open bookings”? Change the link label, keep its destination fixed and use the same experiment wherever the button appears.',
  content: `<h2>1. Choose your starting point</h2>
  <p>For a disposable project, follow the <a href="${demo}">PostgreSQL example</a>. It includes Pages, a Hero, a booking CTA, a consent control and a registered click goal. Start at step 3 once you have seeded it. The remaining steps use its page and field names.</p>
  <p>For an existing installation, use a draft-enabled Payload 3 collection in a Next.js App Router project. Start with a clean working tree. From your project root, preview the changes before applying them.</p>
  ${code('npm install payload-block-experiments\nnpx payload-block-experiments init --dry-run\nnpx payload-block-experiments init\nnpx payload-block-experiments doctor')}
  <h2>2. Connect your page and goal</h2>
  <p>Review permissions and the database lock in <code>experiments.ts</code>. Complete the <a href="@/install/">database and consent setup</a>. The official Website template uses the <strong>Link clicked</strong> goal. The example uses <strong>Booking link click</strong>. Choose the one registered in your application.</p>
  <p>For a custom layout, connect the <a href="@/guides/nextjs-app-router/">Server Component and proxy</a>. Mark the actual link with the goal key. Here is the Website version.</p>
  ${code('<a data-ab-goal="link-click" href="/bookings">Open bookings</a>')}
  <h2>3. Make one controlled change</h2>
  <ol><li>In Payload Admin, open <strong>Main page</strong>, save outstanding edits and expand the CTA. Select <strong>Create experiment from this block</strong> and confirm. The replacement starts in the page draft.</li>
  <li>Open the experiment. Keep A as the control. Set B to “Check availability”. Use the click goal and assign 50% to each variant. Record your <a href="@/calculator/">traffic plan</a> before activation.</li>
  <li>Save, compare mobile and desktop previews and check both destinations. Activate the test and publish the page draft. On <strong>Child page</strong>, replace the existing CTA with an <strong>A/B Experiment</strong> block referencing the same experiment. Publish it.</li></ol>
  <h2>4. Verify the whole path in a private window</h2>
  <p>Open <code>/demo</code> outside the admin session. Allow analytics and scroll the CTA into view. Note the label. Follow <strong>Child page</strong> and check that the label persists. Click it to reach Bookings. Refresh <strong>Experiment results</strong> and compare the two placements.</p>
  <p>One visitor who sees both placements can generate two exposures. Expect one conversion for this click. If either placement is missing, check the <a href="@/guides/troubleshooting/#exposures">exposure checklist</a> before changing the weights.</p>
  <h2>5. Rehearse a release</h2>
  <p>In the disposable project, select <strong>Finish and choose winner</strong> and pick B. Reload both URLs and check for “Check availability”. The <a href="${exampleTest}">browser test</a> performs this rehearsal automatically. It checks delivery, not the effect of the new label.</p>
  <p>For real traffic, wait for the <a href="@/guides/ab-testing-best-practices/">planned analysis</a>. A click answers the original question. To measure completed requests, run a separate test with a <a href="@/guides/conversions/">server-confirmed goal</a>.</p>`,
}

export const examples = {
  path: 'examples/',
  label: 'Payload CMS A/B testing examples',
  title: 'Payload CMS A/B Testing Examples | Hero, CTA, Forms and Pages',
  description:
    'Try seven content experiments in a local Next.js and Payload app. Test a hero, shared CTA, pricing layout, landing page, form or server-confirmed outcome.',
  intro:
    'Use the same two local pages to try seven changes. Start each exercise with a fresh draft or a separate pair of pages. Keep the goal fixed within each test so you can explain exactly what changed.',
  content: `<p>Start the <a href="${demo}">example app</a>. Its editor calls the blocks Hero and CTA. The stored slugs are <code>copy</code> and <code>booking</code>. The following values are layout rows for the example renderer.</p>
  <h2 id="hero">1. Compare hero headlines</h2>
  ${code(`const control = { blockType: 'copy', body: 'Plan a weekend hike' }
const variant = { blockType: 'copy', body: 'Choose a trail for Saturday' }`)}
  <p>Turn the Hero into an experiment. Use the second headline in B. Choose <strong>Demo request submitted</strong> and keep the form link in the navigation unchanged. The CTA below the Hero is a different placement. Its click does not automatically count as a click inside the Hero.</p>
  <h2 id="cta">2. Test a CTA button</h2>
  ${code(`const control = { blockType: 'booking', label: 'Open bookings' }
const variant = { ...control, label: 'Check availability' }`)}
  <p>Use <strong>Booking link click</strong>. Both labels lead to <code>/bookings</code>. The <a href="${demo}/components.tsx">Booking component</a> places <code>data-ab-goal="booking-click"</code> on the anchor. Its Details button has no goal. Try both controls to verify the difference.</p>
  <h2 id="pages">3. Compare landing pages</h2>
  <p>Create a page variant. Leave the original in Hero, related article, CTA order. In the variant, move the CTA above the article. Publish both, start a <a href="@/guides/page-testing/">page run</a> and compare clicks per exposed visitor at the original URL. Keep the headline and button label identical.</p>
  <h2 id="pricing">4. Compare pricing layouts</h2>
  <p>Use two Hero rows as plan headings and a CTA. These are fictional prices. Create the two layouts as separate page versions. Reverse only the order of the plans. Choose the confirmed request goal and keep both offers available.</p>
  ${code(`const day = { blockType: 'copy', body: 'Day hike · $40' }
const weekend = { blockType: 'copy', body: 'Weekend hike · $95' }
const link = { blockType: 'booking', label: 'See dates' }
const original = [day, weekend, link]
const alternative = [weekend, day, link]`)}
  <p>The demo counts saved requests across both topics. To measure only pricing requests, register a dedicated business goal and record it only for a successfully stored pricing request.</p>
  <h2 id="reuse">5. Reuse a block across routes</h2>
  <p>Place the same CTA experiment on <code>/demo</code> and <code>/demo/sub</code>. View both with one browser profile. Compare the labels and then the placement breakdown. The <a href="${exampleTest}">automated example</a> checks persistence, exposures, a click and the release of B.</p>
  <h2 id="forms">6. Measure a submitted form</h2>
  <p>Choose <strong>Demo request submitted</strong> on a fresh Hero test. Allow analytics, see the headline, open <strong>Request a demo</strong> and leave without submitting. Check the report. Then return and submit a topic. Only the saved request should qualify.</p>
  <h2 id="server">7. Confirm an outcome on the server</h2>
  <p>Open the <a href="${demo}/demo-requests.ts">collection hook</a>. It runs on creation and uses the stored document’s ID and timestamp. This excerpt assumes the hook’s request, document and configured options. The demo uses a fixed tenant for its fictional pages.</p>
  ${code(`import { recordBusinessGoal } from 'payload-block-experiments/goals'

await recordBusinessGoal(req, options, {
  tenant: 'north',
  goal: 'demo-requested',
  eventID: 'demo-request-' + doc.id,
  occurredAt: doc.createdAt,
})`)}
  <p>In your app, derive scope from trusted state. A retry must keep the same event ID and time. For page runs use <a href="@/guides/conversions/">the page helper</a>. Review the <a href="@/guides/conversion-optimization/">measurement plan</a> before testing with visitors.</p>`,
}

export const optimization = {
  path: 'guides/conversion-optimization/',
  label: 'Conversion rate optimization with Payload CMS',
  title: 'Conversion Rate Optimization with Payload CMS and Next.js',
  description:
    'Design a Payload CMS experiment around a business outcome. Pick a goal, define attribution and interpret conflicting click and conversion rates in Next.js.',
  intro:
    'Work backwards from the decision you will make. If the decision is whether to replace a site-wide booking prompt, choose the outcome that would justify changing every linked page.',
  content: `<h2>Write a hypothesis an editor can check</h2>
  <p>“Visitors may hesitate because they expect an immediate charge. We think ‘Check availability’ will lead more visitors to complete a request than ‘Book now’.” Keep the destination and form fixed. This prediction concerns completed requests. A click alone cannot test it.</p>
  <h2>Choose a primary metric</h2>
  <div class="table-wrap" role="region" aria-label="Select a conversion goal" tabindex="0"><table><thead><tr><th>Decision</th><th>Goal</th><th>Check before launch</th></tr></thead><tbody>
  <tr><td>Is the next step clearer?</td><td>Click on the CTA</td><td>Only the intended link carries the registered goal.</td></tr>
  <tr><td>Do more people finish the form?</td><td>Saved request</td><td>The server emits the goal only after a successful save.</td></tr>
  <tr><td>Does moving the CTA higher help?</td><td>Confirmed outcome per assigned visitor</td><td>Collect first assignments in a new advanced report before traffic starts.</td></tr></tbody></table></div>
  <h2>What if clicks rise and bookings fall?</h2>
  <p>Consider a hypothetical funnel with 1,000 exposed visitors per arm. A gets 100 unique clicks and 30 confirmed bookings. B gets 140 and 28. The click rate rises from 10% to 14%, while the booking rate moves from 3% to 2.8%. Choosing B on clicks would answer the wrong question.</p>
  <p>This illustration uses two funnel measurements. Each experiment selects one registered goal. Use separate, consented funnel data for diagnostics. These counts alone do not establish a reliable change.</p>
  <h2>Decide who gets credit</h2>
  <p>A visitor might see the same CTA twice and complete the form on a third page. For a block business goal, the most recent eligible placement for that experiment gets credit. Compare unique visitors separately from the placement totals. A <a href="@/guides/page-testing/">page run</a> has its own attribution window. Pausing can interrupt measurement.</p>
  <h2>Run a negative check</h2>
  <ol><li>Visit without consent and confirm that the report records no observation.</li><li>Opt in, expose the test and abandon the form. Confirm the primary goal stays unchanged.</li><li>Complete the <a href="@/examples/#forms">saved request example</a>. Verify the event once, then retry delivery with the same identity.</li></ol>
  <p>Document what you would ship, keep or retest for each outcome. Use the <a href="@/guides/ab-testing-best-practices/">analysis checklist</a> before interpreting lift.</p>`,
}

export const comparison = {
  path: 'compare/',
  label: 'A/B testing plugins for Payload CMS',
  title: 'A/B Testing Plugins for Payload CMS | Compare Three Workflows',
  description:
    'Compare how Payload Block Experiments, FocusReactive and Delmare handle content variants, traffic and measurement. Includes project sources and a trial plan.',
  intro:
    'Choose a plugin by walking through one editorial change and one real conversion. The biggest practical differences are where the variant lives, how a returning visitor receives it and where the team reads the result.',
  content: `<p>We maintain Payload Block Experiments. We reviewed the public documentation and npm releases on <time datetime="2026-12-12">December 12, 2026</time>. This comparison describes documented workflows. It does not rank speed or infer missing capabilities from silence.</p>
  <h2>Where does the experiment live?</h2>
  <div class="table-wrap" role="region" aria-label="Documented plugin workflows" tabindex="0"><table><thead><tr><th>Package</th><th>What the editor changes</th><th>What the developer connects</th></tr></thead><tbody>
  <tr><td><a href="${repo}">Payload Block Experiments</a></td><td>A reusable block experiment linked from several pages, or a complete page variant.</td><td>Visitor middleware, a server renderer and local reporting in PostgreSQL or MongoDB.</td></tr>
  <tr><td><a href="https://github.com/focusreactive/payload-plugins/tree/main/packages/payload-plugin-ab">FocusReactive</a></td><td>Variants in the original page collection. Editors can stage percentage changes in drafts.</td><td>A path-based manifest, Next.js middleware rewrites and optional GA4 attribution.</td></tr>
  <tr><td><a href="https://plugins.delmaredigital.com/docs/experiments">Delmare</a></td><td>A Payload or Puck block, a whole page or an application setting exposed as a flag point.</td><td>Postgres, the appropriate runtime and goals. The admin displays results and a verdict.</td></tr>
  </tbody></table></div>
  <h2>Which workflow should I try first?</h2>
  <h3>One CTA on several routes</h3><p>Try <a href="@/guides/block-testing/#reuse">a shared block experiment</a>. Move from an article to a landing page and check the same visitor sees the same wording. Release one winner and inspect both places. If you use MongoDB, first confirm your <a href="@/guides/self-hosted/#mongodb">replica set and transaction configuration</a>.</p>
  <h3>Page rewrites and GA4</h3><p>If your team already works with page drafts and reads results in GA4, review FocusReactive’s manifest storage options. Decide who can edit variants and who can publish traffic changes. Check that events carry the expected experiment and variant IDs after navigation.</p>
  <h3>Experiments in a visual editor or application settings</h3><p>For Puck content or settings controlled by flag points, review Delmare’s <a href="https://plugins.delmaredigital.com/docs/experiments/quick-start">quick start</a>. Try the editor workflow with a real goal definition and check which users enter the analysis.</p>
  <h2>Run the same trial in staging</h2><ol><li>Start with two variants and one goal. Preview both as an editor and inspect the public HTML separately.</li><li>Visit once without consent, then opt in. Compare a page load with a visible placement and an actual conversion.</li><li>Pause the test, check the control, then release a choice and verify cache invalidation across routes.</li></ol>
  <p>Check package versions and requirements directly on npm for <a href="https://www.npmjs.com/package/payload-block-experiments">payload-block-experiments</a>, <a href="https://www.npmjs.com/package/@focus-reactive/payload-plugin-ab">@focus-reactive/payload-plugin-ab</a> and <a href="https://www.npmjs.com/package/@delmaredigital/payload-experiments">@delmaredigital/payload-experiments</a>. The review covers FocusReactive 4.0.3 and Delmare 0.5.4. For a different decision, see <a href="@/guides/choosing-a-test/">block tests, page tests and application flags</a>.</p>`,
}

export const troubleshooting = {
  path: 'guides/troubleshooting/',
  label: 'Troubleshoot Payload CMS A/B testing',
  title: 'Payload CMS A/B Testing Troubleshooting | Next.js and Tracking',
  description:
    'Diagnose a changing variant, stale Next.js cache, missing exposures, duplicate conversions, MongoDB transaction errors and delayed GA4 or PostHog events.',
  intro:
    'Start with one published URL, a clean browser profile and a single goal. Check the response, the visible block and the local report in that order. Only investigate external delivery once the event appears in Payload.',
  content: `<h2 id="assignment">Why does the same visitor see different variants?</h2>
  <p>Inspect cookie presence without copying values. Check that the first public response sets <code>ab-visitor</code> and the next request returns it. It is HTTP-only, so use the browser storage panel. A missing cookie on a second host, an isolated profile or a different experiment ID can explain a new choice.</p>
  <p>Check that the Next.js 15 middleware or Next.js 16 proxy matcher covers both paths. Compose <code>withBlockVisitor</code> with existing redirects. Ensure both placements reference the same experiment. Two visitors can legitimately get the same label.</p>
  <h2 id="cache">Why does everyone see old content?</h2>
  <p>Check the published page and active state. Compare a hard refresh with a Next.js link navigation and inspect the response headers at the origin and CDN. Personalized responses should stay <code>private, no-store</code>. Preserve variation headers, invalidate the affected routes and purge stale public entries after activation or release. See the <a href="@/guides/nextjs-app-router/">App Router example</a>.</p>
  <h2 id="exposures">I see a variant but no exposure</h2>
  <ol><li>Exit authenticated preview. Check the published page in a visible tab and bring the actual placement into view.</li>
  <li>Check the default consent cookie <code>ab-consent=yes</code> on path <code>/</code> after opt-in. If consent changes without navigation, dispatch <code>ab-consent-change</code>. Keep the browser and server checks consistent.</li>
  <li>Inspect the observation request in the network panel. If it is missing, check client hydration and the tracker. If it fails, check the configured API prefix, request cookies and server logs. Redact headers before sharing diagnostics.</li></ol>
  <h2 id="goals">Exposures appear but conversions do not</h2>
  <p>Match the goal key on the actual anchor to the configured click goal. A link outside the observed placement cannot count as a click inside it. For a business goal, confirm a successful save, a matching visitor and scope, an eligible earlier exposure and a stable event identity. A retry of a credited event should not add another conversion.</p>
  <h2 id="database">Why do database writes fail?</h2>
  <p>On MongoDB, verify a replica set and transaction support in the adapter. Check the unique indexes. On PostgreSQL, compare enabled modules with the applied migrations. Missing assignment tables or the page observation source event ID indicate a schema check is needed. Generate and review migrations for the host app in staging. Follow the <a href="@/guides/self-hosted/">storage checklist</a>.</p>
  <h2 id="srm">What should I do about a sample ratio mismatch?</h2>
  <p>Compare first assignments with the configured weights. Check route coverage, repeated IDs, consent timing and whether a cached response bypassed assignment. Avoid drawing a winner conclusion while the mismatch is unresolved. Exposure counts may differ simply because one variant sits lower on the page.</p>
  <h2 id="delivery">Why are GA4 or PostHog events missing?</h2>
  <p>Check the worker schedule and pending deliveries. Confirm the app and worker use the same destinations. For GA4, check the web measurement ID and event age. For PostHog, match the project region and use the project token. Review the <a href="@/guides/analytics/">worker example</a> before retrying. Never paste request URLs containing credentials into an issue.</p>
  <p>Include the package version, adapter, Next.js version and a minimal reproduction in a <a href="${repo}/issues">bug report</a>. Use the <a href="@/guides/ab-testing-tutorial/">local tutorial</a> as a control.</p>`,
}

export const practice = {
  path: 'guides/ab-testing-best-practices/',
  label: 'A/B testing best practices for Payload CMS',
  title: 'A/B Testing Best Practices for Payload CMS | Planning and QA',
  description:
    'Plan a Payload CMS experiment before launch. Estimate sample size and duration, rehearse assignment, check follow-up and decide when the evidence is inconclusive.',
  intro:
    'Before you publish the draft, write down who enters the test, the outcome you will count, the smallest worthwhile effect and the rule for stopping. Ask another editor to reproduce the plan from those notes.',
  content: `<h2>Plan for eligible visitors</h2>
  <p>Suppose a landing page converts 10% of eligible visitors and the smallest useful change is an increase to 12%. Enter 2 percentage points as the minimum increase. A 2% relative increase would reach only 10.2% and would require a different plan.</p>
  <p>For a two-sided fixed-horizon comparison with 80% power, a 5% false positive rate and equal allocation, the <a href="@/calculator/">sample size calculator</a> estimates 3,841 visitors per group. At 1,000 eligible new assignments per day, that takes eight days to enroll. With seven days of follow-up, plan for 15 days. These are planning assumptions, not observed traffic.</p>
  <h2>What if traffic is uneven?</h2>
  <p>Keep those inputs and send only 25% to B. The planner now estimates 7,556 visitors for A and 2,519 for B. Allow 11 days for enrollment plus seven for follow-up. Use eligible people rather than page views as the daily input. A repeat visit to a linked block is not another independent person.</p>
  <h2>Rehearse the decision before starting</h2>
  <ol><li>Write one hypothesis and <a href="@/guides/conversion-optimization/">pick a primary outcome</a>. Record the eligible routes and whether other tests overlap.</li>
  <li>Choose the denominator. For a block that moves below the fold, compare assignment-based results if the question concerns all eligible visitors. Enable advanced measurement before the first assignment.</li>
  <li>Preview both layouts, opt in outside preview and complete one known conversion. Verify the <a href="@/guides/troubleshooting/#srm">allocation check</a> as data arrives.</li></ol>
  <h2>When should I stop?</h2>
  <p>For a fixed-horizon design, use the planned analysis after enrollment and follow-up. Repeatedly checking an ordinary 95% interval and stopping at the first positive result changes the error rate. For repeated decisions, review the plugin’s <a href="@/guides/statistics/">sequential report</a> and its assumptions. The fixed-horizon planner does not predict when that report will reach a conclusion.</p>
  <p>Leave time for delayed outcomes. Pausing a page run stops new conversions. A scheduled end pauses traffic and still requires an editorial decision. If the interval includes both a meaningful loss and a useful gain, record an inconclusive result. Keep the control if that was your agreed fallback.</p>
  <h2>After release</h2><p>Verify the selected content on all linked pages and archive the decision with the traffic split, outcome definition and any tracking incidents. Treat interesting device or campaign slices as hypotheses for a new test. Read the <a href="${source}docs/advanced-statistics.md">statistical methods and limitations</a>.</p>`,
}
