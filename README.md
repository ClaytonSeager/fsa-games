# FSA Games

[Full Stack Automation’s games](https://claytonseager.github.io/fsa-games/), including [Sprout Spots](https://claytonseager.github.io/fsa-games/sprout-spots/).

This is a standalone, static website. GitHub Pages serves `/docs` on `main`. The browser loads artwork, video, captions and fonts from the same site. The HTML includes navigation and support contacts even with JavaScript disabled.

## Preview

From the repository root, run `python3 -m http.server 8080 --bind 127.0.0.1 --directory docs` and visit [the local site](http://127.0.0.1:8080/). No build or dependency installation is required.

## Maintain the catalog

- Each title has its own directory, with a game guide, support and privacy pages. Add one new list item to `docs/index.html` for each game.
- Keep old game, support, privacy and terms URLs working for installed versions. Check the app links and store listing when paths change.
- Keep links relative for the GitHub Pages project subpath. Update canonical and social URLs if moving to another domain.
- When a game adds online features or changes what it collects, review its public disclosures and support instructions with the release.
- Check both small and large screens, captions, enlarged screenshots, keyboard navigation and contact links before publishing. Push reviewed changes to `main` to trigger a Pages deployment.

Game artwork and branding belong to their respective owners. Outfit and Lilita One are distributed under the SIL Open Font License. License files are in [the fonts directory](docs/assets/fonts/).
