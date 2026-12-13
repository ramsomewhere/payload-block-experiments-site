import { crumb } from './guides.mjs'
import { origin, source } from './layout.mjs'
const fields = [
  ['baseline', 'Baseline conversion (%)', 10, 0.01, 99.99, 'any'],
  ['mde', 'Minimum increase (pp)', 2, 0.01, 99.99, 'any'],
  ['perDay', 'New visitors per day', 1000, 1, 1000000000, 1],
  ['windowDays', 'Follow-up days', 7, 0, 90, 1],
  ['variantShare', 'Traffic to B (%)', 50, 1, 99, 'any'],
  ['power', 'Power (%)', 80, 51, 99.9, 'any'],
  ['alpha', 'False positive rate (%)', 5, 0.01, 49.99, 'any'],
]
const inputs = (items) =>
  items
    .map(
      ([name, label, value, min, max, step]) =>
        `<label>${label}<input type="number" name="${name}" value="${value}" inputmode="${step === 1 ? 'numeric' : 'decimal'}" min="${min}" max="${max}" step="${step}" required></label>`,
    )
    .join('')
export const calculator = {
  path: 'calculator/',
  label: 'Sample size calculator',
  title: 'Free A/B Test Sample Size and Duration Calculator',
  description:
    'Estimate visitors per variant and test duration with a two-sided sample size calculator. Set the baseline rate, minimum lift, traffic split, power and follow-up.',
  body: `<div class="wrap indexpage calc">${crumb('Calculator')}<h1>A/B test sample size calculator<span class="stop">.</span></h1>
<p class="lead">Estimate how many visitors you need for a two-variant test and how long to wait for conversions. All calculations run in your browser.</p>
<noscript>Enable JavaScript to change the estimate. The example calculation below works without it.</noscript>
<div class="calc-grid"><form id="planner"><div class="input-grid">${inputs(fields.slice(0, 4))}</div>
<p>Enter the total number of eligible new assignments per day across both variants. An increase of 2 percentage points (pp) takes 10% to 12%.</p>
<details><summary>Traffic and statistical settings</summary><div class="input-grid">${inputs(fields.slice(4))}</div></details>
<button type="reset" class="textlink">Reset example</button></form>
<section class="estimate" aria-live="polite" aria-atomic="true"><div id="calc-result"><h2>Estimated sample size</h2><strong id="total">7,682</strong> visitors
<div class="split"><span></span></div><div class="counts"><span id="a-count">A · 3,841</span><span id="b-count">B · 3,841</span></div>
<h2>Total duration</h2><strong id="days">15 days</strong><p id="explain">8 days to enroll + 7 days of follow-up.</p><p id="sparse" hidden>Very few expected outcomes. Treat this approximation cautiously.</p></div><p id="calc-error" hidden></p></section></div>
<div class="doc math"><h2>How do I calculate A/B test sample size?</h2>
<p>This tool uses the same two-sided normal approximation as the plugin’s fixed-horizon planner. For example, detecting a change from 10% to 12% with 80% power, a 5% false positive rate and equal traffic requires about 3,841 visitors per group. At 1,000 new visitors a day, allow eight days to enroll and another seven for outcomes.</p>
<p>The estimate assumes a steady arrival rate and independent binary outcomes. Plan the minimum detectable effect before launch. Repeated checks, several variants or rare events may need a different design. The estimated date is not a rule for declaring a winner.</p>
<p><a href="${source}docs/advanced-statistics.md#plan-sample-size-and-duration">Review the formula</a> or <a href="@/guides/statistics/">learn how to read sequential evidence</a>.</p><a href="@/install/" class="solid">Use this in Payload</a></div></div>`,
  extra: {
    '@type': 'WebApplication',
    name: 'A/B test sample size calculator',
    url: origin + 'calculator/',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
}
