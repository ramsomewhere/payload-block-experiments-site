# Payload CMS A/B testing guides and sample size calculator

[Install the plugin](https://ramsomewhere.github.io/payload-block-experiments-site/install/) · [Guides](https://ramsomewhere.github.io/payload-block-experiments-site/guides/) · [Sample size calculator](https://ramsomewhere.github.io/payload-block-experiments-site/calculator/) · [Source plugin](https://github.com/ramsomewhere/payload-block-experiments) · [npm](https://www.npmjs.com/package/payload-block-experiments)

[Payload Block Experiments](https://ramsomewhere.github.io/payload-block-experiments-site/) is a self-hosted A/B testing plugin for Payload CMS and Next.js. This repository contains its English documentation, interactive calculator and [captioned videos](https://ramsomewhere.github.io/payload-block-experiments-site/demo/).

- [Run the full Payload CMS A/B testing tutorial](https://ramsomewhere.github.io/payload-block-experiments-site/guides/ab-testing-tutorial/)
- [Try the examples](https://ramsomewhere.github.io/payload-block-experiments-site/examples/)
- [Compare Payload CMS experimentation plugins](https://ramsomewhere.github.io/payload-block-experiments-site/compare/)
- [Troubleshoot missing exposures and conversions](https://ramsomewhere.github.io/payload-block-experiments-site/guides/troubleshooting/)
- [Render a variant in the Next.js App Router](https://ramsomewhere.github.io/payload-block-experiments-site/guides/nextjs-app-router/)
- [Use PostgreSQL or a MongoDB replica set](https://ramsomewhere.github.io/payload-block-experiments-site/guides/self-hosted/)
- [Send consented events to GA4 or PostHog](https://ramsomewhere.github.io/payload-block-experiments-site/guides/analytics/)

## Run locally

Use Node.js 22 or later. The build and content checks use only built-in Node modules.

```sh
npm run build
npm test
npm run preview
```

Open [the local site](http://127.0.0.1:4387/payload-block-experiments-site/). The preview serves the same project path as GitHub Pages and supports video range requests.

## Publish an update

Edit the templates in `src/` and static files in `docs/assets/`. Run the build and tests. Commit both the source and the generated files under `docs/`. GitHub Pages serves that folder on `main`. No package release or plugin repository workflow is required.

For a plugin update, verify the installation commands and peer versions, update the tag in `src/layout.mjs` and review all examples. Check the calculator against the tagged plugin's sample planner. Keep the demo transcript and captions in sync with the recording.

## Discovery and measurement

Each article is readable from its HTML response. The build writes canonical URLs, social cards, JSON-LD, [sitemap.xml](https://ramsomewhere.github.io/payload-block-experiments-site/sitemap.xml) and a short [guide index](https://ramsomewhere.github.io/payload-block-experiments-site/llms.txt). On a GitHub Pages subpath only the domain-level robots file can control crawler access. The project copy is available for deployment at a dedicated domain root.

If the domain changes, update `origin` in `src/layout.mjs`, rebuild, and test canonical URLs and links. Verify the URL-prefix property in Google Search Console and submit its sitemap. Submit the same absolute sitemap URL in Bing Webmaster Tools. Keep the Google verification file in `docs/` unchanged. Track query impressions, clicks and index coverage there. The site does not collect visitor identities or report install intentions to a third party.

## Licenses and reuse

- **Code and examples** use the [MIT license](LICENSE), including the calculator and snippets in articles.
- **Original documentation and article text** use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit ramsomewhere, link to the original and the license, and indicate changes.
- **Original media and brand assets** have all rights reserved where applicable. You may share links and [embed the official videos](https://ramsomewhere.github.io/payload-block-experiments-site/licenses/#videos) with credit. Third-party materials keep their own terms.

See [CONTENT-LICENSE.md](CONTENT-LICENSE.md) for the scope, attribution requirements and permissions for each type of material.

## Credits

- Site source and the sample planner from [Payload Block Experiments v0.3.0](https://github.com/ramsomewhere/payload-block-experiments/blob/v0.3.0/packages/payload-block-experiments/src/advanced-math.ts) use the [MIT license](LICENSE).
- The [32-second demo](https://ramsomewhere.github.io/payload-block-experiments-site/demo/) and [walkthrough](https://ramsomewhere.github.io/payload-block-experiments-site/demo/walkthrough/) are silent. The [developer tutorial](https://ramsomewhere.github.io/payload-block-experiments-site/demo/tutorial/) uses original instrumental music and interface sounds. All three show the fictional Tidelark site with synthetic sessions.
- The [original hiking demo](https://ramsomewhere.github.io/payload-block-experiments-site/demo/original/) uses simulated visitor sessions. The demo project's mountain photograph comes from [Unsplash](https://images.unsplash.com/photo-1464822759023-fed622ff2c3b). The A/B keycap illustration was generated for this site.
- Geist and IBM Plex Mono are self-hosted under their respective SIL Open Font Licenses in [docs/assets](docs/assets).
- [Simple Icons](https://simpleicons.org/) supplies technology marks under [CC0](src/icons/LICENSE.md). Trademarks remain with their owners. This independent project is not endorsed by Payload or the companies represented.
