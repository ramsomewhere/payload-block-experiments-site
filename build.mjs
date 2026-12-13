import { writeFileSync, mkdirSync } from 'node:fs'
import { origin, page, repo, registry, name, version } from './src/layout.mjs'
import { home } from './src/home.mjs'
import { articles, article, guides } from './src/guides.mjs'
import { calculator } from './src/calculator.mjs'
import { films } from './src/films.mjs'
import { licenses } from './src/licenses.mjs'
const pages = [
  home,
  guides,
  ...articles.map(article),
  ...films,
  calculator,
  licenses,
]
for (const data of pages) {
  mkdirSync('docs/' + data.path, { recursive: true })
  writeFileSync('docs/' + data.path + 'index.html', page(data))
}
writeFileSync(
  'docs/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages
      .map(({ path }) => '  <url><loc>' + origin + path + '</loc></url>')
      .join('\n') +
    '\n</urlset>\n',
)
writeFileSync(
  'docs/robots.txt',
  'User-agent: *\nAllow: /\n\nSitemap: ' + origin + 'sitemap.xml\n',
)
writeFileSync(
  'docs/llms.txt',
  '# ' +
    name +
    '\n\n> ' +
    home.description +
    '\n\nCurrent guide version ' +
    version +
    '. Install with npm install payload-block-experiments. Run npx payload-block-experiments init and npx payload-block-experiments doctor. Review consent, permissions and database changes before deployment.\n\n## Guides and tools\n\n' +
    pages
      .map(
        (p) => '- [' + p.label + '](' + origin + p.path + '): ' + p.description,
      )
      .join('\n') +
    '\n\n## Source and distribution\n\n- [GitHub](' +
    repo +
    ')\n- [npm](' +
    registry +
    ')\n- [Release notes](' +
    repo +
    '/releases/tag/v' +
    version +
    ')\n',
)
writeFileSync(
  'docs/404.html',
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Payload Block Experiments</title><link rel="stylesheet" href="' +
    origin +
    'assets/style.css"></head><body><main class="wrap indexpage"><h1>Page not found<span class="stop">.</span></h1><p class="lead">This page may have moved.</p><a class="solid" href="' +
    origin +
    '">Return to Payload Block Experiments</a></main></body></html>',
)
console.log('Generated ' + pages.length + ' static pages.')
