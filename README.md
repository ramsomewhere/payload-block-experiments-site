# Payload Block Experiments website

[Install the plugin](https://ramsomewhere.github.io/payload-block-experiments-site/install/) · [Guides](https://ramsomewhere.github.io/payload-block-experiments-site/guides/) · [Sample size calculator](https://ramsomewhere.github.io/payload-block-experiments-site/calculator/) · [Source plugin](https://github.com/ramsomewhere/payload-block-experiments) · [npm](https://www.npmjs.com/package/payload-block-experiments)

This repository hosts the independent English website for Payload Block Experiments. The plugin tests reusable blocks and complete pages in Payload CMS and Next.js.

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

If the domain changes, update `origin` in `src/layout.mjs`, rebuild, and test canonical URLs and links. Verify the URL-prefix property in Google Search Console and submit its sitemap. Track query impressions, clicks and index coverage there. The site does not collect visitor identities or report install intentions to a third party.

## Credits

- Site source and the sample planner from [Payload Block Experiments v0.3.0](https://github.com/ramsomewhere/payload-block-experiments/blob/v0.3.0/packages/payload-block-experiments/src/advanced-math.ts) use the [MIT license](LICENSE).
- The real plugin walkthrough uses simulated visitor sessions. The demo project's mountain photograph comes from [Unsplash](https://images.unsplash.com/photo-1464822759023-fed622ff2c3b). The A/B keycap illustration was generated for this site.
- Geist and IBM Plex Mono are self-hosted under their respective SIL Open Font Licenses in [docs/assets](docs/assets).
- [Simple Icons](https://simpleicons.org/) supplies technology marks under [CC0](src/icons/LICENSE.md). Trademarks remain with their owners. This independent project is not endorsed by Payload or the companies represented.
