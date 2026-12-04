
# NexaTech — IT Consulting Landing and Case Library

NexaTech is a multi-page educational website for a fictional IT consulting company. The project was developed as part of a Web Technologies laboratory assignment focused on semantic HTML, accessibility, reusable templates, and responsive images.

## Pages

- **Home** (`index.html`) — company introduction, services, featured projects, and contact CTA.
- **Services** (`services.html`) — IT consulting, cloud solutions, software development, and digital transformation.
- **Case Studies** (`case-studies.html`) — technology projects, solutions, and outcomes.
- **Contact** (`contact.html`) — contact information and an HTML contact form.

## Technologies

- HTML5 with semantic elements
- EJS templates for reusable Header and Footer
- Vite for development and production builds
- SCSS with BEM naming conventions
- Responsive WebP images using `picture` and `srcset`
- Schema.org structured data (JSON-LD)
- `data-i18n` attributes for future internationalization
- ESLint for JavaScript code validation

## Features

- Four interconnected HTML pages
- Semantic page structure and accessible navigation
- Active navigation indicators with `aria-current`
- Responsive Hero images
- Reusable EJS partials
- Contact form with native HTML validation
- Structured data describing the organization
- Internationalization-ready text attributes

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

Open `http://localhost:5173/` in your browser.

## Production Build

Create the production build:

```bash
npm run build:vite
```

Preview the production version:

```bash
npm run preview:vite
```

The production preview is available at `http://localhost:4173/`.

## Validation

All four HTML pages were checked using the W3C Nu HTML Checker after the production build.

The final validation results showed no HTML errors or warnings.

## Project Status

Web Technologies — Laboratory Work 2: Semantic HTML and Markup.

The project is prepared for further styling and interactivity in subsequent laboratory assignments.

## Author

Educational project developed using the provided Web Technologies starter template.
