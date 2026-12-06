# Tactics Ogre: LUCT — Community Wiki Archive

A fast, fully static Vue wiki for **Tactics Ogre: Let Us Cling Together**. It preserves the classic guide from `luct.tacticsogre.com` and adds a curated layer of community-guide material sourced from GameFAQs. Everything is rendered from local JSON files — no API, no database, and no runtime network access.

## Features

- **162 local pages** — 117 character profiles, 41 original guide pages, and 4 community note pages.
- **Original guide archive** — classes, walkthroughs, buried treasure, Warren Report, magic, items, cheats, endings, and more.
- **Community Notes menu** — original English notes on battle mechanics, recruitment, endings, and hidden items. PSP remake facts and turn-order basics are folded into the existing Tips and Tutorial pages.
- **Two themes** — dark by default, with a light theme toggle in the header. The choice is remembered locally.
- **Instant search** (`⌘K` / `Ctrl+K`) across pages, characters, and section headings, with category filters.
- **Readability pass** — legacy light-page colours (including table text set to `black`, `brown`, and dark reds/blues) are automatically remapped to accessible colours for the dark theme.
- **Offline-first** — bundled fonts, local sprites, relative asset paths, and hash-based routing. The built `dist/` folder runs from a subdirectory, a GitHub Pages site, or a local file.

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
npm run preview  # serve the production build locally
```

No environment variables or external services are required.

## Offline / static behavior

| Concern | How it is handled |
| --- | --- |
| Page data | Static JSON under `src/data/`, loaded with `import.meta.glob` and bundled into the build. |
| Fonts | Cinzel, Inter, and JetBrains Mono are stored in `public/assets/fonts/` and declared with local `@font-face` rules. No CDN links in `index.html`. |
| Images | All sprites, maps, and downloads live in `public/assets/` and are resolved through `assetUrl()` with a relative base. |
| Routing | `createWebHashHistory()` plus `base: './'` in `vite.config.js` — deep links work without server rewrites and from `file://`. |
| External links | Guide titles and archive credits open the original sites in a new tab. They are optional references; nothing on the page depends on them loading. |

To verify offline behavior, run `npm run build`, open `dist/index.html` directly in a browser, and navigate between pages. No network requests are needed.

## Deploying to GitHub Pages

1. `npm run build`
2. Publish the `dist/` folder (GitHub Actions `pages` workflow, or push the built folder to a `gh-pages` branch).
3. No `404.html` fallback or rewrite rule is needed because routes use URL hashes.

## Data sources and attribution

| Source | Used for | Credit |
| --- | --- | --- |
| [luct.tacticsogre.com](https://luct.tacticsogre.com/) | The original guide archive: walkthroughs, class data, Warren Report, tips, items, magic, and all character profiles. | Original guide and content by Chris Powell (Chris Gonzalez). Used with attribution; all rights remain with the original author. |
| [GameFAQs — Tactics Ogre FAQ list](https://gamefaqs.gamespot.com/ps/198881-tactics-ogre/faqs) | Supplementary mechanics, recruitment, ending, hidden-item, and PSP facts used in the Community Notes pages and in the Tips/Tutorial additions. | Community research by Town_Knave, coineineagh, Megaten_Yoshi, Fragnarok, Volt, and others. Full guide text is **not** copied into this repository. |
| Google Fonts | Font files (Cinzel, Inter, JetBrains Mono) vendored locally for offline use. | Open Font License; see `public/assets/fonts/`. |

This is a non-commercial, educational fan archive. If you are a source author and want changes to how your work is credited or linked, please open an issue.

## Project structure

```text
src/
  components/     Sidebar, search modal, HTML renderer, lightbox
  composables/    Shared search-modal and lightbox state
  data/
    pages/        One JSON file per wiki page (static content)
    navigation.js Sidebar groups and slug-to-route map
    pagesMeta.json, searchIndex.json, guideSections.json, characters.json
  router/         Hash-based Vue Router configuration
  utils/          Page loader, asset URLs, wiki HTML color normalization
  views/          Home, wiki page, character, report, and map views
public/assets/    Sprites, maps, downloads, and local fonts
```

## Contributing

Contributions are welcome:

1. Fork the repository and create a feature branch.
2. Keep new wiki content in English and store it as a JSON page under `src/data/pages/`.
3. Register the page in `navigation.js`, `pagesMeta.json`, and `searchIndex.json` so it appears in the menu and search.
4. Run `npm run build` and make sure no external runtime requests are introduced.
5. Open a pull request with a short description of the change.

## License

The source code of this project is open source and released under the [MIT License](LICENSE). Wiki text, sprite artwork, and community guide content remain the property of their respective creators and are included here only with attribution as a fan archive.
