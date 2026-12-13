import { readFileSync } from 'node:fs'
export const repo = 'https://github.com/ramsomewhere/payload-block-experiments'
export const siteRepo = repo + '-site'
export const siteSource = siteRepo + '/blob/main/'
export const textLicense = 'https://creativecommons.org/licenses/by/4.0/'
export const registry =
  'https://www.npmjs.com/package/payload-block-experiments'
export const version = '0.3.1'
export const release = repo + '/releases/tag/v' + version
export const source = repo + '/blob/v' + version + '/'
export const origin =
  'https://ramsomewhere.github.io/payload-block-experiments-site/'
export const name = 'Payload Block Experiments'
export const install = 'npm install payload-block-experiments'
export const esc = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const art = {
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  book: '<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14"/>',
  play: '<circle cx="12" cy="12" r="10"/><path fill="currentColor" stroke="none" d="M10 7.8v8.4l6.5-4.2Z"/>',
  close: '<path d="M5 5l14 14M19 5 5 19"/>',
  menu: '<path d="M3 7h18M3 16h18"/>',
  plus: '<path d="M4 12h16M12 4v16"/>',
  terminal: '<path d="m4 5 7 7-7 7m9 0h7"/>',
}
export function icon(key) {
  if (art[key])
    return (
      '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      art[key] +
      '</svg>'
    )
  return readFileSync('src/icons/' + key + '.svg', 'utf8')
    .replace(
      'role="img"',
      'aria-hidden="true" width="24" height="24" fill="currentColor"',
    )
    .replace(/<title>.*?<\/title>/, '')
}
export const code = (text, cli = false) =>
  `<div class="snippet${cli ? ' command' : ''}"><pre><code>${esc(text)}</code></pre><button type="button" class="copy" aria-label="Copy ${cli ? 'install command' : 'code'}" title="Copy to clipboard">${icon('copy')}${icon('check')}</button><span role="status" class="copied"></span></div>`
export const watch = `<a data-watch class="watch" href="@/demo/">${icon('play')}Watch demo <span>0:32</span></a>`
const dimensions = {
  compare: [1440, 690],
  results: [1440, 690],
  'page-runs': [1160, 930],
  statistics: [1266, 1370],
}
export const fig = (image, alt, caption) =>
  `<figure><a href="@/assets/${image}.webp"><img loading="lazy" width="${dimensions[image][0]}" height="${dimensions[image][1]}" src="@/assets/${image}.webp" alt="${esc(alt)}"></a><figcaption>${caption}</figcaption></figure>`
export function video(key, label) {
  const base = '@/assets/' + key
  const fallback =
    key === 'tutorial' ? '' : `<source src="${base}.webm" type="video/webm">`
  return `<video id="player" controls playsinline preload="none" poster="${base}-poster.webp" width="1920" height="1080" aria-label="${esc(label)}"><source src="${base}.mp4" type="video/mp4">${fallback}<track kind="captions" src="${base}.vtt" srclang="en" label="English"><a href="${base}.mp4">Download the video</a></video>`
}
const brand = `<a class="brand" href="@/"><img width="33" height="33" src="@/assets/mark.svg" alt="">${name}</a>`
const nav = `<header class="mast"><div class="wrap bar">${brand}<nav id="navigation" aria-label="Main"><a href="@/#how-it-works">How it works</a><a href="@/guides/">Guides</a><a href="@/calculator/">Calculator</a><a href="@/#faq">FAQ</a></nav><div class="actions"><a class="github" href="${repo}" aria-label="GitHub repository">${icon('github')}<span>GitHub</span></a><a class="solid" href="@/install/">Get started</a><button class="menu" type="button" aria-label="Toggle navigation" aria-controls="navigation" aria-expanded="false">${icon('menu')}${icon('close')}</button></div></div></header>`
const foot = `<footer><div class="wrap"><div class="foot-top">${brand}<nav aria-label="Footer"><a href="@/install/">Installation</a><a href="@/guides/">Guides</a><a href="@/examples/">Examples</a><a href="@/compare/">Compare</a><a href="@/calculator/">Calculator</a><a href="${repo}/releases">Changelog</a><a href="${registry}">npm</a><a href="${repo}">GitHub</a></nav></div><div class="legal"><span>Independent open-source plugin for Payload CMS.</span><span>Maintained by <a href="https://github.com/ramsomewhere">ramsomewhere</a> · <a href="${source}LICENSE">Plugin license (MIT)</a> · <a href="@/licenses/">Site licenses and reuse</a></span></div></div></footer>`
export function page(data) {
  const { path, title, description, body, label } = data,
    url = origin + path,
    root = path ? '../'.repeat(path.split('/').length - 1) : './'
  const schema = [
    {
      '@type': 'WebSite',
      '@id': origin + '#site',
      name,
      url: origin,
      inLanguage: 'en',
    },
    {
      '@type': 'WebPage',
      '@id': url + '#page',
      url,
      name: title,
      description,
      inLanguage: 'en',
      isPartOf: { '@id': origin + '#site' },
      about: { '@id': origin + '#plugin' },
      ...(path && { breadcrumb: { '@id': url + '#breadcrumbs' } }),
      mainEntity: {
        '@id':
          data.article || data.extra ? url + '#content' : origin + '#plugin',
      },
    },
    {
      '@type': 'SoftwareSourceCode',
      targetProduct: { '@id': origin + '#application' },
      '@id': origin + '#plugin',
      name,
      url: origin,
      codeRepository: repo,
      programmingLanguage: 'TypeScript',
      license: source + 'LICENSE',
      version,
      author: {
        '@type': 'Person',
        name: 'ramsomewhere',
        url: 'https://github.com/ramsomewhere',
      },
      sameAs: [registry, repo],
    },
  ]
  if (!path)
    schema.push({
      '@type': 'SoftwareApplication',
      '@id': origin + '#application',
      sameAs: [repo, registry],
      name,
      url,
      description,
      softwareVersion: version,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Cross-platform',
      downloadUrl: registry,
      license: source + 'LICENSE',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      isAccessibleForFree: true,
    })
  if (path)
    schema.push({
      '@type': 'BreadcrumbList',
      '@id': url + '#breadcrumbs',
      itemListElement: [
        { name: 'Home', item: origin },
        ...(path.startsWith('guides/') && path != 'guides/'
          ? [{ name: 'Guides', item: origin + 'guides/' }]
          : []),
        { name: label, item: url },
      ].map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })),
    })
  if (data.article)
    schema.push({
      '@type': 'TechArticle',
      '@id': url + '#content',
      about: { '@id': origin + '#plugin' },
      isAccessibleForFree: true,
      headline: label,
      license: textLicense,
      usageInfo: origin + 'licenses/#text',
      description,
      url,
      mainEntityOfPage: url,
      author: {
        '@type': 'Person',
        name: 'ramsomewhere',
        url: 'https://github.com/ramsomewhere',
      },
      image: origin + 'assets/share.png',
      inLanguage: 'en',
    })
  if (data.extra) schema.push({ '@id': url + '#content', ...data.extra })
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="robots" content="max-image-preview:large"><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#ffffff">
<link rel="sitemap" type="application/xml" href="@/sitemap.xml"><link rel="canonical" href="${url}"><link rel="icon" href="@/assets/mark.svg" type="image/svg+xml">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:site_name" content="${name}">
<meta property="og:url" content="${url}"><meta property="og:type" content="${data.article ? 'article' : 'website'}"><meta property="og:image" content="${origin}assets/share.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="A/B testing for Payload CMS with Payload Block Experiments">
<meta name="twitter:image:alt" content="A/B testing for Payload CMS with Payload Block Experiments"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${origin}assets/share.png">
<link rel="preload" href="@/assets/geist.woff2" as="font" type="font/woff2" crossorigin>
<link href="@/assets/style.css" rel="stylesheet"><script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema }).replaceAll('<', '\\u003c')}</script>
<script src="@/assets/site.js" defer></script>${path === 'calculator/' ? '<script type="module" src="@/assets/calculator.js"></script>' : ''}
</head><body><a class="skip" href="#main">Skip to content</a>${nav}<main id="main">${body}</main>${foot}
${!path ? `<dialog aria-label="Watch the demo"><div class="dialogHead"><strong>Payload Block Experiments</strong><button class="close" aria-label="Close demo">${icon('close')}</button></div>${video('short', 'One CTA test across two pages')}<div class="dialogFoot"><span>Two simulated visitors. English captions.</span><a href="@/demo/">All videos and transcripts</a></div></dialog>` : ''}
</body></html>`.replaceAll('@/', '' + root)
}
