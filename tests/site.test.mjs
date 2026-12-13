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

test('Search Console verification and discovery files stay in sync', () => {
  const file = 'googleeacccd9412171c46.html'
  assert.equal(text(file).trim(), 'google-site-verification: ' + file)
  assert.ok(text('robots.txt').includes('Sitemap: ' + origin + 'sitemap.xml'))
  assert.match(text('404.html'), /name="robots" content="noindex"/)
  assert.equal(new Set(urls).size, urls.length)
  for (const path of [
    'guides/nextjs-app-router/',
    'guides/self-hosted/',
    'guides/analytics/',
  ])
    assert.ok(pages.has(origin + path), path)
  const seen = new Set([origin])
  for (const url of seen) {
    for (const [, link] of pages
      .get(url)
      .matchAll(/<a\s[^>]*href="([^"]+)"/g)) {
      const target = new URL(link, url)
      target.hash = ''
      if (pages.has(target.href)) seen.add(target.href)
    }
  }
  assert.deepEqual(
    seen,
    new Set(urls),
    'All sitemap pages need a path from the homepage',
  )
})

test('Social URLs, schema references and image dimensions agree with the HTML', () => {
  for (const [url, html] of pages) {
    assert.ok(html.includes('property="og:url" content="' + url + '"'), url)
    for (const [img] of html.matchAll(/<img\b[^>]+>/g)) {
      assert.match(img, /\balt="/)
      assert.match(img, /\bwidth="\d+"/)
      assert.match(img, /\bheight="\d+"/)
    }
    const graph = JSON.parse(
      html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1],
    )['@graph']
    const page = graph.find(
      (node) => node.url === url && node['@type'] === 'WebPage',
    )
    const ids = new Set(graph.map((node) => node['@id']))
    assert.ok(ids.has(page.mainEntity['@id']), url)
    assert.ok(ids.has(page.about['@id']), url)
    if (url !== origin) assert.ok(ids.has(page.breadcrumb['@id']), url)
    assert.equal(
      graph.find((node) => node['@type'] === 'SoftwareSourceCode').author.name,
      'ramsomewhere',
    )
  }
})

test('Generated inventory, page entities and social cards match their canonical URLs', async () => {
  const { readdirSync } = await import('node:fs')
  const documents = readdirSync('docs', { recursive: true })
    .filter(
      (file) =>
        file.endsWith('.html') &&
        file !== '404.html' &&
        file !== 'googleeacccd9412171c46.html',
    )
    .map(
      (file) => origin + file.replaceAll('\\', '/').replace(/index\.html$/, ''),
    )
  assert.deepEqual(documents.sort(), [...urls].sort())
  const bodies = new Set()
  for (const [url, html] of pages) {
    assert.ok(url.startsWith(origin) && url.endsWith('/'), url)
    const ref = new URL(url)
    assert.equal(ref.search + ref.hash, '')
    assert.doesNotMatch(html, /name="keywords"|\bnofollow\b/i)
    const content = html.match(/<main id="main">(.+?)<\/main>/s)[1]
    assert.ok(!bodies.has(content), url)
    bodies.add(content)
    const graph = JSON.parse(
      html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1],
    )['@graph']
    const entity = (type) => graph.find((item) => item['@type'] === type)
    assert.equal(entity('WebSite').url, origin)
    assert.equal(entity('WebPage').url, url)
    if (url === origin) {
      assert.equal(
        entity('SoftwareSourceCode').version,
        entity('SoftwareApplication').softwareVersion,
      )
    } else {
      assert.equal(entity('BreadcrumbList').itemListElement.at(-1).item, url)
    }
    if (html.includes('<article class="doc">')) {
      assert.equal(entity('TechArticle').mainEntityOfPage, url)
      assert.equal(entity('TechArticle').author.name, 'ramsomewhere')
    }
    if (url.startsWith(origin + 'demo/')) {
      const movie = entity('VideoObject')
      const src = html.match(/<source src="([^"]+)" type="video\/mp4"/)[1]
      const poster = html.match(/<video [^>]*poster="([^"]+)"/)[1]
      assert.equal(movie.contentUrl, new URL(src, url).href)
      assert.equal(movie.thumbnailUrl, new URL(poster, url).href)
    }
    for (const key of ['title', 'description', 'image']) {
      const property = html.match(
        new RegExp('property="og:' + key + '" content="([^"]+)"'),
      )[1]
      assert.ok(
        html.includes('name="twitter:' + key + '" content="' + property + '"'),
        url,
      )
    }
  }
})

test('Video pages use the intended cuts, captions and seekable transcripts', () => {
  const home = pages.get(origin)
  assert.match(home, /Watch demo <span>0:32/)
  assert.match(home, /assets\/short\.mp4/)
  for (const [route, key, duration, count] of [
    ['demo/', 'short', 'PT32S', 11],
    ['demo/walkthrough/', 'walkthrough', 'PT1M27.5S', 23],
    ['demo/tutorial/', 'tutorial', 'PT7M8S', 60],
    ['demo/original/', 'demo', 'PT1M24.4S', 14],
  ]) {
    const html = pages.get(origin + route)
    assert.ok(html.includes('assets/' + key + '.mp4'))
    assert.ok(html.includes('assets/' + key + '.vtt'))
    assert.ok(html.includes('"duration":"' + duration + '"'))
    assert.equal(
      text('assets/' + key + '.vtt').split(' --> ').length - 1,
      count,
    )
    assert.equal(
      html.match(/data-seek="/g).length,
      count + (key === 'tutorial' ? 8 : 0),
    )
    assert.ok(!html.includes('data-seek="NaN"'))
    assert.equal(html.includes('Instrumental music'), key === 'tutorial')
  }
})

test('Licensing distinguishes software, editorial text and official video embeds', () => {
  const rights = origin + 'licenses/'
  const policy = pages.get(rights)
  assert.ok(
    policy.includes(
      'payload-block-experiments-site/blob/main/CONTENT-LICENSE.md',
    ),
  )
  assert.ok(policy.includes('payload-block-experiments-site/blob/main/LICENSE'))
  assert.ok(
    readFileSync('CONTENT-LICENSE.md', 'utf8').includes(
      'https://creativecommons.org/licenses/by/4.0/',
    ),
  )
  for (const [url, html] of pages) {
    const footer = html.split('<footer>')[1]
    const links = [...footer.matchAll(/href="([^"]+)"/g)].map(
      (m) => new URL(m[1], url).href,
    )
    assert.ok(links.includes(rights), url)
    const graph = JSON.parse(
      html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1],
    )['@graph']
    for (const item of graph) {
      if (item['@type'] === 'TechArticle') {
        assert.equal(
          item.license,
          'https://creativecommons.org/licenses/by/4.0/',
        )
        assert.equal(item.usageInfo, rights + '#text')
        assert.match(html, /Code under MIT/)
      } else if (item['@type'] === 'VideoObject') {
        assert.equal(item.usageInfo, rights + '#videos')
        assert.equal(item.license, undefined)
        assert.ok(policy.includes('src=&quot;' + item.contentUrl + '&quot;'))
        assert.ok(policy.includes('href=&quot;' + url + '&quot;'))
      } else if (
        ['SoftwareSourceCode', 'SoftwareApplication'].includes(item['@type'])
      ) {
        assert.match(
          item.license,
          /payload-block-experiments\/blob\/v[\d.]+\/LICENSE$/,
        )
      }
    }
  }
})
