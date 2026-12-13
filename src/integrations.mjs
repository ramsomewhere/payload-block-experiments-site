import { code, source } from './layout.mjs'

export const router = {
  path: 'guides/nextjs-app-router/',
  label: 'A/B testing in the Next.js App Router',
  title: 'Next.js App Router A/B Testing with Payload CMS',
  description:
    'Render a Payload block variant in a React Server Component. Connect Next.js middleware or proxy, keep responses private and check assignment across routes.',
  intro:
    'For server-side A/B testing, give each request a visitor ID before rendering the page. Pass the request headers and the Payload blocks to a Server Component. Your existing React renderer receives the selected content.',
  content: `<h2>Which parts does the installer handle?</h2>
 <p>On the official Website template, follow the <a href="@/install/">installation guide</a> first. The installer connects the block renderer on the home and slug routes. Check the generated files before adding anything by hand. The example below is for a custom landing page with a <a href="https://payloadcms.com/docs/fields/blocks">Payload blocks field</a> at <code>pages.layout</code>.</p>
 <h2>1. Assign a visitor on the public route</h2>
 <p>For a new Next.js 16 proxy, put this in <code>proxy.ts</code> alongside your app directory. In Next.js 15 use <code>middleware.ts</code> and rename the function to <code>middleware</code>. Adjust the matcher to include every public route where you reuse the experiment.</p>
 ${code(`import type { NextRequest } from 'next/server'
import { withBlockVisitor } from 'payload-block-experiments/middleware'

export function proxy(request: NextRequest) {
  return withBlockVisitor(request)
}

export const config = { matcher: ['/tours', '/itinerary'] }`)}
 <p>If a proxy already handles redirects or authentication, keep it and pass its response to <code>withBlockVisitor(request, response)</code>. The helper can set the visitor cookie before analytics opt-in. Decide when to allow that cookie separately from measurement consent.</p>
 <h2>2. Render the selected block on the server</h2>
 <p>In your async page component, load the page with the correct access checks. This excerpt assumes an initialized Payload instance, a page with a layout, a draft flag and your own block renderer. Keep the request headers on the server.</p>
 ${code(`import { headers } from 'next/headers'
import { renderPayloadBlocks } from 'payload-block-experiments/next'

// Inside the async Server Component
return renderPayloadBlocks({
  payload,
  headers: await headers(),
  page: page.id,
  blocks: page.layout ?? [],
  draft,
  render: (block, index) => renderExistingBlock(block, index),
})`)}
 <p>Use the same collection and layout path as your plugin configuration. For a custom CTA, add the registered <a href="@/guides/conversions/">click goal</a> to the actual link. To compare entire landing pages, use <a href="@/guides/page-testing/">page runs and page routing</a> instead.</p>
 <h2 id="server-side">How do I split traffic on the server?</h2>
 <p>In Payload Admin, set the two variant weights to 50 and 50 for an even split. The proxy supplies a stable visitor ID. The renderer uses that ID and the experiment to select content before sending HTML. Calling a random number generator inside a React component would make a second decision on every render.</p>
 <p>To test server-side delivery, disable JavaScript in a separate staging browser and inspect the first HTML response. The selected CTA should already be present. Reload with the same cookies and compare. Restore JavaScript for the visibility tracker and click events. An HTML response alone cannot confirm that someone saw the block.</p>
 <h2>3. Check the first request and the next navigation</h2>
 <ol><li>Publish the <a href="@/guides/block-testing/#reuse">same experiment on both pages</a>. Open the first page in a clean browser profile. Record the button label and follow a link to the other route. With the same visitor cookie and stable allocation, the label should match.</li>
 <li>Check that personalized responses carry <code>Cache-Control: private, no-store</code> through your CDN. Preserve Next.js variation headers. Purge stale public entries when activating the test. A second browser can legitimately receive the same variant.</li>
 <li>Opt in, scroll the placement into view and click. Check the exposure and conversion in Payload Admin. If assignment works but the report is empty, verify consent and visibility before debugging the traffic split. See the <a href="@/guides/troubleshooting/#assignment">assignment checklist</a>.</li></ol>
 <p>See the <a href="${source}packages/payload-block-experiments/src/next.ts">server helper</a> and <a href="${source}docs/integration.md#caching-public-pages">cache and revalidation checklist</a>.</p>`,
}
export const storage = {
  path: 'guides/self-hosted/',
  label: 'Self-hosting with PostgreSQL or MongoDB',
  title: 'Self-Hosted A/B Testing in Payload CMS | Postgres & MongoDB',
  description:
    'Run Payload CMS experiments without third-party analytics. Compare PostgreSQL migrations and MongoDB replica set requirements, then verify local tracking.',
  intro:
    'Payload Block Experiments stores assignments for advanced reports, visible exposures and conversions in your Payload database. You can run a split test without a third-party analytics service. The MIT license is free. You supply the app, database and hosting.',
  content: `<h2>Which database should I use?</h2>
 <p>Keep the adapter your app already uses if it meets the requirements below. The plugin needs transactions to coordinate concurrent edits and measurements. Start with a staging copy of your schema and synthetic content.</p>
 <div class="table-wrap" role="region" aria-label="Database requirements" tabindex="0"><table><thead><tr><th>Payload adapter</th><th>Before traffic</th><th>Lock in experiments.ts</th></tr></thead><tbody>
 <tr><td><a href="https://payloadcms.com/docs/database/postgres">PostgreSQL</a></td><td>Review and apply your schema migration</td><td><code>postgresExperimentLock</code></td></tr>
 <tr><td><a href="https://payloadcms.com/docs/database/mongodb">MongoDB</a></td><td>Use a replica set, transactions and unique indexes</td><td><code>mongoExperimentLock</code></td></tr></tbody></table></div>
 <h2 id="postgresql">How do I set up A/B testing with PostgreSQL?</h2>
 <p>Run the <a href="@/install/">installer</a> first. If adapter detection is ambiguous, specify <code>--adapter postgres</code> during initialization. Check which optional modules you enabled before generating the migration.</p>
 ${code('npx payload migrate:create add_block_experiments')}
 <p>Inspect the migration against your actual schema, including observations and any optional assignments or schedules. Back up the database before applying <code>npx payload migrate</code> in staging. The demo migrations target the demo collections. Generate your own for an existing site.</p>
 <h2 id="mongodb">Can I run experiments on MongoDB?</h2>
 <p>Yes, with a replica set. Set the replica set name in the connection string or adapter settings, enable transactions and verify unique indexes. A standalone instance lacks the atomic updates the plugin requires. If needed, select <code>--adapter mongodb</code> during initialization.</p>
 <p>The <a href="${source}packages/payload-block-experiments/src/adapters/mongodb.ts">MongoDB lock</a> coordinates writes in the same session. If an edit conflicts, refresh the document and review the latest revision before retrying.</p>
 <h2>How can I verify local conversion tracking?</h2>
 <ol><li>Leave <code>options.analytics</code> unset. Review who can manage experiments. Run <code>npx payload-block-experiments doctor</code> for static checks. It cannot verify a live database connection.</li>
 <li>Publish a <a href="@/guides/block-testing/">CTA experiment</a>. In a clean browser with analytics consent, view the block and click the link. Refresh the results in Payload Admin.</li>
 <li>Check the goal and placement against your request. Repeat with consent withheld in another profile and confirm the report gains no observation. Verify separately that your host app has no unwanted analytics integrations.</li></ol>
 <p>If you later need a dashboard outside Payload, review <a href="@/guides/analytics/">optional event forwarding</a> and the identifiers it sends before enabling it.</p>`,
}
export const analytics = {
  path: 'guides/analytics/',
  label: 'Send events to GA4 and PostHog',
  title: 'Payload CMS A/B Testing with GA4 and PostHog',
  description:
    'Forward experiment exposures and conversions from Payload CMS to GA4 or PostHog. Configure the server adapters, schedule delivery and diagnose missing events.',
  intro:
    'First verify a conversion in Payload Admin. To send the same event to GA4 or PostHog, configure an analytics adapter on the server and run a scheduled worker. Local reporting works with both integrations disabled.',
  content: `<h2>Which events reach the provider?</h2>
 <p>After consent and a visible exposure, look for <code>experiment_exposure</code>. A qualifying <a href="@/guides/conversions/">click or confirmed outcome</a> produces <code>experiment_conversion</code>. A visitor who never sees a block can be assigned a variant without generating either event.</p>
 <h2>Configure one destination or both</h2>
 <p>Use this server-only module for two destinations. Set the plugin’s <code>analytics</code> option to the exported adapter. For just one destination, export that adapter directly and omit the other configuration. Keep provider credentials outside your repository and client bundle.</p>
 ${code(`import { createLocalReq, type Payload } from 'payload'
import {
  combineAnalytics, flushAnalytics, ga4Analytics, postHogAnalytics,
} from 'payload-block-experiments/analytics'

export const analytics = combineAnalytics({
  ga4: ga4Analytics({
    measurementId: process.env.GA4_MEASUREMENT_ID!,
    apiSecret: process.env.GA4_API_SECRET!,
  }),
  posthog: postHogAnalytics({
    projectToken: process.env.POSTHOG_PROJECT_TOKEN!,
    region: 'eu',
  }),
})

export async function deliver(payload: Payload) {
  return flushAnalytics(await createLocalReq({}, payload), analytics, 50)
}`)}
 <h3 id="ga4">GA4 Measurement Protocol</h3>
 <p>Supply a web measurement ID and API secret. The adapter defaults to US collection and accepts <code>region: 'eu'</code>. To join consented web activity, map the Google tag client ID with <code>analyticsIdentity(req)</code>. A successful HTTP response alone does not confirm that a report contains the event.</p>
 <h3 id="posthog">PostHog</h3>
 <p>Match the region to your project, using <code>'us'</code> for US ingestion. Use a project token. The adapter sends a stable event UUID and disables person profile processing. Both adapters share the configured anonymous identity. Keep identifiers opaque and review consent before forwarding.</p>
 <h2>Why are events missing or duplicated?</h2>
 <ol><li>Schedule <code>deliver(payload)</code> every minute in a trusted job with the same configuration as the app. Check the backlog. The GA4 adapter rejects events older than 72 hours.</li>
 <li>In a staging property, compare <code>experiment_id</code>, <code>variant_id</code> and <code>goal</code> with one known test. Check the local report first, then the worker, then the destination.</li>
 <li>A worker can stop after a successful send. Use <code>event_id</code> for deduplication and pass a shared persistent receipt store as the second argument to <code>combineAnalytics</code> to skip acknowledged destinations on retry.</li></ol>
 <p>Review the <a href="${source}packages/payload-block-experiments/src/destinations.ts">event payloads</a> or <a href="@/guides/self-hosted/">keep measurement in your own database</a>.</p>`,
}
