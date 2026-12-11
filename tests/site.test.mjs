import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { origin, install } from '../src/layout.mjs'
import { samplePlan } from '../docs/assets/plan.js'
const text = (p) => readFileSync('docs/' + p, 'utf8')
const urls = Array.from(
  text('sitemap.xml').matchAll(/<loc>(.+?)<\/loc>/g),
  (m) => m[1],
)
const pages = new Map(
  urls.map((url) => [url, text(url.slice(origin.length) + 'index.html')]),
)
test('Every page has one heading, a unique title and description, matching canonical and structured data', () => {
  assert.ok(pages.size >= 10)
  const titles = new Set(),
    descriptions = new Set()
  for (const [url, html] of pages) {
    assert.equal(html.match(/<h1[ >]/g)?.length, 1, url)
    assert.ok(html.includes('lang="en"'))
    assert.ok(html.includes('<link rel="canonical" href="' + url + '">'), url)
    assert.doesNotMatch(html, /noindex|localhost|127\.0\.0\.1|@\//i)
    const graph = JSON.parse(
      html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1],
    )['@graph']
    assert.ok(
      graph.some((x) => x['@type'] === 'WebPage' && x.url === url),
      url,
    )
    const title = html.match(/<title>(.*?)<\/title>/)[1],
      desc = html.match(/name="description" content="([^"]+)"/)[1]
    titles.add(title)
    descriptions.add(desc)
    assert.ok(desc.length > 75 && desc.length < 185)
    assert.match(html, /property="og:image"/)
    assert.ok(text('llms.txt').includes('(' + url + ')'))
  }
  assert.equal(titles.size, pages.size)
  assert.equal(descriptions.size, pages.size)
})
test('Every internal link, fragment and referenced asset resolves under the GitHub Pages prefix', () => {
  for (const [url, html] of pages)
    for (const [, link] of html.matchAll(/(?:href|src|poster)="(.*?)"/g)) {
      const ref = new URL(link, url)
      if (ref.origin !== new URL(origin).origin) continue
      assert.ok(ref.href.startsWith(origin), ref.href)
      const anchor = ref.hash.slice(1)
      ref.hash = ''
      const file = ref.href.slice(origin.length)
      if (!pages.has(ref.href))
        assert.ok(existsSync('docs/' + file), url + ' -> ' + file)
      if (anchor)
        assert.ok(
          pages.get(ref.href).includes('id="' + anchor + '"'),
          url + ' -> ' + link,
        )
    }
  assert.ok(pages.get(origin).includes(install))
  assert.ok(existsSync('docs/assets/share.png'))
})
test('Calculator agrees with the plugin reference examples and rejects impossible inputs', () => {
  const input = {
    baseline: 0.1,
    mde: 0.02,
    alpha: 0.05,
    power: 0.8,
    perDay: 1000,
    variantShare: 0.5,
    windowDays: 7,
  }
  assert.deepEqual(samplePlan(input), {
    control: 3841,
    variant: 3841,
    total: 7682,
    enrollmentDays: 8,
    days: 15,
    sparse: false,
  })
  const unequal = samplePlan({ ...input, variantShare: 0.25 })
  assert.deepEqual([unequal.control, unequal.variant], [7556, 2519])
  for (const change of [
    { mde: 0.9 },
    { baseline: 0 },
    { perDay: 0 },
    { power: 0.5 },
    { windowDays: -1 },
  ])
    assert.throws(() => samplePlan({ ...input, ...change }), RangeError)
})
