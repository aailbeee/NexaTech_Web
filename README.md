# NexaTech — IT Consulting Landing and Case Library

NexaTech is a responsive multi-page educational website for a fictional IT consulting company. The project was developed as part of Web Technologies laboratory works 1–3, covering Figma design, semantic HTML, EJS templates, SCSS architecture, and responsive layouts.

## Pages

- **Home** (`index.html`) — company introduction, services, featured projects, and contact CTA.
- **Services** (`services.html`) — IT consulting, cloud solutions, software development, digital transformation, and service details.
- **Case Studies** (`case-studies.html`) — featured projects, solutions, and outcomes.
- **Contact** (`contact.html`) — contact information and an HTML contact form.

## Technologies

- HTML5 with semantic elements
- EJS templates for reusable Header and Footer
- Vite for development and production builds
- SCSS with the 7-1 architecture and BEM methodology
- SCSS variables, functions, and mixins
- CSS Grid and Flexbox
- Responsive WebP images and SVG icons
- CSS transitions and keyframe animations
- Print styles and utility classes
- Schema.org structured data (JSON-LD)
- `data-i18n` attributes for future internationalization
- ESLint for JavaScript validation

## Features

- Four interconnected and responsive HTML pages
- Semantic HTML and accessible navigation
- Active navigation indicators using `aria-current`
- Mobile-first layouts with responsive breakpoints
- Reusable EJS partials and SCSS components
- Responsive Hero images using `picture` and `srcset`
- Reusable SVG icons for services and case studies
- Contact form with native HTML validation
- CSS animations with reduced-motion support
- Print-friendly page styles
- Structured data describing the organization

The contact form is currently a demonstration interface and does not send messages to a server. The `data-i18n` attributes prepare the interface for future translation support.

## SCSS Architecture

The project follows the SCSS 7-1 architecture with a single `main.scss` entry point.

```text
src/
└── styles/
    ├── abstracts/
    │   ├── _variables.scss
    │   ├── _functions.scss
    │   └── _mixins.scss
    ├── base/
    │   ├── _reset.scss
    │   ├── _typography.scss
    │   ├── _utilities.scss
    │   ├── _print.scss
    │   └── _animations.scss
    ├── components/
    │   ├── _buttons.scss
    │   ├── _service-card.scss
    │   └── _case-card.scss
    ├── layout/
    │   ├── _grid.scss
    │   ├── _header.scss
    │   └── _footer.scss
    ├── pages/
    │   ├── _home.scss
    │   ├── _services.scss
    │   ├── _case-studies.scss
    │   └── _contact.scss
    ├── themes/
    ├── vendors/
    └── main.scss
```

The styles are organized by responsibility:

- **abstracts** — variables, functions, and reusable mixins.
- **base** — reset, typography, utility classes, print styles, and animations.
- **components** — reusable buttons and cards.
- **layout** — containers, navigation, header, and footer.
- **pages** — page-specific styles.
- **themes** — reserved for additional themes.
- **vendors** — reserved for third-party stylesheets.

SCSS modules are connected using `@use`.

## SCSS Variables, Functions, and Mixins

The design system uses shared variables for colors, typography, spacing, border radii, container widths, and responsive breakpoints.

The `rem()` function converts pixel-based sizes into rem units, while `color-mix()` provides reusable color calculations.

The project includes mixins for:

- Containers and Flexbox layouts
- CSS Grid layouts
- Typography
- Responsive media queries
- Custom 12-column grids using `row()` and `col()` with gutters

These tools reduce repeated CSS declarations and simplify responsive styling.

## Responsive Design

The project uses a mobile-first approach with the following screen sizes:

- **360–390px** — mobile layout
- **768px and above** — tablet layout
- **1280px and above** — desktop layout

Layouts were also designed for wider desktop screens, including 1440px.

CSS Grid and Flexbox are used to rearrange content depending on screen width. Images use WebP, and the Hero section provides separate desktop and mobile assets.

## Utility Classes and Animations

Spacing and visibility utility classes use the `u-` prefix.

The project includes three CSS keyframe animations:

- `appear` — scale and opacity transition
- `fade` — smooth opacity transition
- `slide` — vertical entrance animation

CSS transitions are also used for buttons, links, and cards.

The `prefers-reduced-motion` media query is used to disable selected animations and transitions when reduced motion is requested.

## Print Styles

The project includes an `@media print` stylesheet that:

- Hides unnecessary navigation and interactive buttons
- Removes decorative backgrounds
- Improves text readability
- Reduces unnecessary page breaks inside cards
- Adjusts spacing for printed pages

## Getting Started

### Requirements

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/aailbeee/NexaTech_Web.git
cd NexaTech_Web
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev:vite
```

Open the local address displayed by Vite, usually:

`http://localhost:5173/NexaTech_Web/`

On Windows PowerShell, `npm.cmd` can be used instead of `npm`.

## Production Build

Build the project:

```bash
npm run build:vite
```

Preview the production version:

```bash
npm run preview:vite
```

The preview is usually available at:

`http://localhost:4173/NexaTech_Web/`

## Code Validation

Run ESLint:

```bash
npm run lint
```

The project uses ESLint to validate JavaScript source files and Vite configuration.

The HTML pages were also validated during Laboratory Work 2 using the W3C Nu HTML Checker.

## Published Website

GitHub Pages preview:

https://aailbeee.github.io/NexaTech_Web/

## Project Status

**Web Technologies — Laboratory Work 1:** Figma design and layout planning.

**Web Technologies — Laboratory Work 2:** Semantic HTML, EJS templates, accessibility, and responsive images.

**Web Technologies — Laboratory Work 3:** SCSS architecture 7-1, BEM, responsive design, reusable components, utility classes, animations, and print styles.

The project is prepared for further JavaScript interactivity and API integration in Laboratory Work 4.

## Author

Educational project developed using the provided Web Technologies starter template.