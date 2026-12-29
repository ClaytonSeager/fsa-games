# FSA Games

Explore [Full Stack Automation’s games](https://fullstackautomation.dev/), [Sprout Spots](https://fullstackautomation.dev/sprout-spots/) and [Monster Truck Learn](https://fullstackautomation.dev/monster-truck-learn/).

Visit [player support](https://fullstackautomation.dev/support/), read the [privacy policies](https://fullstackautomation.dev/privacy/) or review the [terms of use](https://fullstackautomation.dev/terms/). Send game questions, accessibility feedback and privacy requests to [support@fullstackautomation.dev](mailto:support@fullstackautomation.dev).

This is a standalone, static website. GitHub Pages serves `/docs` on `main`. The browser loads artwork, video, captions and fonts from the same site. The HTML includes navigation and support contacts even with JavaScript disabled.

## Preview

From the repository root, run `python3 -m http.server 8080 --bind 127.0.0.1 --directory docs` and visit [the local site](http://127.0.0.1:8080/). No build or dependency installation is required.

## Maintain the catalog

- Each title has its own directory, with a game guide, support and privacy pages. List each game in `docs/index.html`, `docs/support/index.html` and `docs/privacy/index.html`.
- Keep old game, support, privacy and terms URLs working for installed versions. Check the app links and store listing when paths change.
- Keep navigation and asset links relative so they work at both the custom domain root and the GitHub Pages project path. Use `https://fullstackautomation.dev/` for canonical and social preview URLs.
- When a game adds online features or changes what it collects, review its public disclosures and support instructions with the release.
- Check both small and large screens, captions, enlarged screenshots, keyboard navigation and contact links before publishing. Push reviewed changes to `main` to trigger a Pages deployment.

Game artwork and branding belong to their respective owners. Outfit and Lilita One are distributed under the SIL Open Font License. License files are in [the fonts directory](docs/assets/fonts/).
