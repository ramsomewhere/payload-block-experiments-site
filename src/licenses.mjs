import {
  code,
  esc,
  icon,
  origin,
  siteRepo,
  siteSource,
  source,
  textLicense,
} from './layout.mjs'
import { crumb } from './guides.mjs'
import { tutorial } from './practice.mjs'
import { films } from './films.mjs'

function embed({ path, extra }) {
  const markup = `<video controls playsinline preload="none" width="1920" height="1080"
  style="max-width:100%;height:auto" aria-label="${esc(extra.name)}"
  poster="${extra.thumbnailUrl}" src="${extra.contentUrl}">
</video>
<p><a href="${origin + path}">${esc(extra.name)}</a> by ramsomewhere</p>`
  return `<details><summary>${esc(extra.name)}${icon('plus')}</summary>${code(markup)}</details>`
}

export const licenses = {
  path: 'licenses/',
  label: 'Licenses and reuse',
  title: 'Code, Content and Video Licenses | Payload Block Experiments',
  description:
    'Reuse MIT code examples, credit a Payload Block Experiments guide under CC BY 4.0 or embed the official videos with a link to the source.',
  body: `<div class="wrap reading">${crumb('Licenses and reuse')}
    <div class="article-grid"><div class="doc">
      <h1>Licenses and reuse<span class="stop">.</span></h1>
      <p class="lead">You can copy a code example, translate a guide or embed a video. Each has its own terms, even when they appear on the same page.</p>
      <h2 id="code">Code and examples</h2>
      <p>The <a href="${siteSource}LICENSE">MIT license</a> covers the website code, sample size calculator and original code snippets, including examples shown in guides and videos. Keep the copyright and permission notices with copies or substantial portions of the software. The <a href="${source}LICENSE">plugin also uses MIT</a>.</p>
      <h2 id="text">Articles and documentation</h2>
      <p>You can share and adapt original text, including tutorials, FAQs and transcripts, under <a href="${textLicense}">CC BY 4.0</a>. Commercial use is welcome. Credit ramsomewhere, link to the original and the license, retain notices and indicate changes. Avoid implying endorsement or restricting the rights the license grants.</p>
      <p><strong>Example credit for a translation</strong><br>Translated and shortened from <a href="@/${tutorial.path}">${esc(tutorial.label)}</a> by ramsomewhere, © 2026, licensed under <a href="${textLicense}">CC BY 4.0</a>.</p>
      <h2 id="videos">Share or embed a video</h2>
      <p>Share links freely. To embed a video, stream the unmodified file from this site and keep the visible credit and link to the original page. You may include its hosted poster and captions. The examples below work on commercial sites too.</p>
      <div class="embeds">${films.map(embed).join('')}</div>
      <h2 id="media">Media and brand assets</h2>
      <p>Except for the permissions above, ramsomewhere reserves all rights held in the videos, music, sound effects, thumbnails, illustrations, screenshots, logos and other original media. For reuploads, edits or separate use of these assets, <a href="${siteRepo}/issues">request permission</a> unless your use is already allowed.</p>
      <p>Third-party materials keep their own terms. Public domain material, legal exceptions and previous grants of permission remain unaffected. See the <a href="${siteSource}CONTENT-LICENSE.md">full policy</a> and <a href="${siteSource}README.md#credits">credits</a>.</p>
    </div>
    <aside><strong>On this page</strong><nav aria-label="Licenses"><a href="#code">Code and examples</a><a href="#text">Articles and documentation</a><a href="#videos">Video embeds</a><a href="#media">Media and brand assets</a></nav><a href="@/demo/">Watch the demo</a></aside>
    </div></div>`,
}
