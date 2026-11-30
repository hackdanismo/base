<p align="center">
  <img src="assets/base-logo.svg" alt="Base UI components" width="360">
</p>

# Base

[![Licence: MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](LICENSE)
![npm: 11.19.0](https://img.shields.io/badge/npm-11.19.0-CB3837.svg)

Base is a reusable UI component library built with HTML, CSS and vanilla JavaScript. Its dashboard lets you preview buttons, links, cards, lists, accordions, modals and carousels, inspect their source, and copy examples into your projects. Component styles use custom properties and a single named cascade layer per component. Bun bundles CSS and JavaScript for the dashboard.

## Local setup

Install Git, [Bun](https://bun.sh), and Python 3 for the preview server. Node.js and npm are optional: Bun runs the build. The npm badge records the local npm version used when this README was updated; it is not a published package version or a build requirement.

```sh
git clone https://github.com/hackdanismo/base.git
cd base
bun --version
bun install
bun run build
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://localhost:8000>. Serve the repository root so the dashboard can fetch component source files for its code tabs. Opening `index.html` directly from the filesystem does not support those fetches.

Run `bun install` to install the syntax highlighter and Sharp image build dependency. If you use nvm, run `nvm install` and `nvm use` to select the Node.js version recorded in `.nvmrc`.

## Compile changes

Edit files in `styles/` or `scripts/`, run `bun run build`, and refresh the browser. This regenerates responsive image variants and the two minified bundles loaded by `index.html`. Avoid editing generated files directly.

| Command | Output |
| --- | --- |
| `bun run build` | Responsive images and both minified bundles |
| `bun run images:build` | WebP/AVIF variants in `assets/images/` |
| `bun run css:build` | `dist/styles.min.css` |
| `bun run js:build` | `dist/scripts.min.js` |
| `bun run css:dev` | Watches CSS and writes `dist/styles.css` |
| `bun run js:dev` | Watches JavaScript and writes `dist/scripts.js` |

The watch commands produce unminified files with different names from those referenced by the dashboard. Run `bun run build` to update the files the dashboard currently loads.

## Dashboard version and image examples

The sidebar version is imported from `package.json` at build time. Run `bun run build` for each release and deploy the matching `index.html`, `dist/`, `assets/`, and source files together. The label reflects the version in the deployed bundle; no separate dashboard version needs updating.

JPEG files in `assets/images/` are the source images and browser fallbacks. `bun run images:build` generates width-specific WebP and AVIF alternatives. Each image example includes download links for all files referenced in its copyable HTML; save them under `assets/images/` in the destination project.

## Project structure

```text
base/
├── README.md                         # Project overview and local workflow
├── LICENSE                           # MIT licence terms
├── package.json                      # Project metadata and build commands
├── .nvmrc                            # Optional Node.js version for nvm
├── .gitignore                        # Dependencies, caches and local file exclusions
├── index.html                        # Component dashboard and example markup
├── assets/
│   └── base-logo.svg                 # Project logo used in this README
├── dist/
│   ├── styles.min.css                # Generated production CSS
│   └── scripts.min.js                # Generated production JavaScript
├── styles/
│   ├── styles.css                    # CSS imports and cascade layer order
│   ├── dashboard.css                 # Dashboard layout and presentation
│   ├── base.css                      # Base typography, layout and content styles
│   ├── reset.css                     # Browser style resets
│   ├── grid.css                      # Grid layout utilities
│   ├── font/
│   │   └── font.css                  # Darker Grotesque font-face declaration
│   └── components/
│       ├── accordion/accordion.css   # Accordion appearance and states
│       ├── button/button.css         # Button variables, variants and groups
│       ├── card/card.css             # Card styles and variants
│       ├── card-container/card-container.css # Card collection layout
│       ├── carousel/carousel.css     # Slides, controls and pagination dots
│       ├── link/link.css             # Link styles and variants
│       ├── list/list.css             # List styles and spacing
│       └── modal/modal.css           # Dialog and overlay styles
└── scripts/
    ├── build-css.js                  # CSS bundling and build error handling
    ├── build-scripts.js              # JavaScript entry point importing modules
    ├── dashboard.js                  # Source tabs, copying and navigation
    └── components/
        ├── accordion/accordion.js    # Expand/collapse interaction
        ├── carousel/carousel.js      # Slide navigation and pagination
        └── modal/modal.js            # Dialog opening, closing and focus handling
```

The CSS entry point imports the components and dashboard stylesheet. The base, reset, grid and font stylesheets are separate utilities, not included in that bundle. The font declaration references a WOFF2 file that is not included in the repository; supply that asset before using it.

## Licence

The [LICENSE](LICENSE) file contains the MIT licence.