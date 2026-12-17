# NexaTech — IT Consulting Landing and Case Library

NexaTech is a responsive, multi-page educational website for a fictional IT consulting company. The project was developed as part of Web Technologies Laboratory Works 1–4, covering Figma design, semantic HTML, EJS templates, SCSS architecture, responsive layouts, JavaScript interactivity, and REST API integration.

The application uses Vite for development and production builds, Axios for HTTP requests, and a local json-server for data storage and retrieval.

## 1. Pages

- **Home** (`index.html`) — company introduction, services overview, featured projects, and contact CTA.
- **Services** (`services.html`) — IT consulting, cloud solutions, software development, digital transformation, and service descriptions.
- **Case Studies** (`case-studies.html`) — API-driven case library with search, filtering, sorting, pagination, detailed project views, and likes.
- **Contact** (`contact.html`) — contact information and a validated form that sends messages to the local API.

## 2. Technology Stack

- HTML5 and semantic markup
- EJS templates for reusable Header and Footer
- SCSS with the 7-1 architecture and BEM methodology
- CSS Grid, Flexbox, and responsive layouts
- JavaScript ES modules and classes
- Native DOM API for dynamic rendering
- Axios for HTTP requests
- json-server for a local REST API
- Vite for development and production builds
- ESLint for JavaScript validation
- Responsive WebP images and SVG icons
- Schema.org structured data (JSON-LD)
- `data-i18n` attributes for future internationalization

The project does not use React, Vue, jQuery, or TypeScript.

## 3. Implemented Functionality

### 3.1. Responsive Interface

The website contains four interconnected HTML pages with consistent navigation, reusable components, and responsive layouts.

The interface includes:

- Mobile-first styling
- Active navigation indicators using `aria-current`
- Responsive Hero images using `picture` and `srcset`
- Reusable SVG icons
- CSS transitions and animations
- Reduced-motion support
- Print-friendly styles
- Accessible form labels and status messages

### 3.2. Dynamic Case Studies

The Case Studies page retrieves project records from json-server through Axios.

The JavaScript application renders the records dynamically using the `ListView` class instead of hardcoded HTML cards.

The database contains 12 demonstration case studies associated with four IT consulting services.

### 3.3. Search, Filtering, and Sorting

Users can search case studies by project title or description.

Filtering is available by industry, including FinTech, Healthcare, Retail, Education, and other industries represented in the database.

Sorting options include:

- Highest rating
- Lowest rating
- Title A–Z
- Title Z–A

The filter state is maintained in a JavaScript state object. Changing search, filter, or sorting options resets the pagination to the first page.

### 3.4. Pagination

The `Paginator` class divides the filtered case studies into pages.

- Four case studies per page
- Previous and Next navigation
- Numbered page buttons
- Active page highlighting
- Disabled navigation at the beginning and end
- Accessible navigation labels

With 12 unfiltered case studies, the application displays three pages.

### 3.5. Case Study Details and Hash Routing

The application uses a custom `HashRouter` class without third-party routing libraries.

Supported routes include:

| Route | Description |
|---|---|
| `#/list` | Case studies list |
| `#/item/1` | Details of case study 1 |
| `#/item/8` | Details of case study 8 |
| `#/item/:id` | Details of the selected project |

The detail view loads project information using `ItemService.getById()` and displays the project title, industry, description, solution, outcome, and rating.

The Back to Case Studies link returns users to the list without reloading the entire page.

Invalid routes and failed API requests display error messages.

### 3.6. API Response Caching

The `ItemService` class implements in-memory caching using JavaScript `Map`.

Previously retrieved GET responses are reused during the current page session.

The implementation also tracks pending requests to prevent duplicate simultaneous requests to the same endpoint.

Successful POST and PATCH operations invalidate the corresponding cached resource.

The cache is cleared when the browser page is reloaded.

### 3.7. Loading and Error States

The application provides feedback during asynchronous operations.

Examples include:

- Loading case studies
- Loading project details
- Failed API requests
- Sending a contact message
- Failed contact form submission
- Saving a like

Status messages use accessibility attributes such as `role="status"`, `role="alert"`, and `aria-live`.

### 3.8. Optimistic Likes

Each case study detail view includes a Like button.

When the user clicks the button:

1. The displayed like count increases immediately.
2. The application sends a PATCH request to json-server.
3. If the request succeeds, the updated value is retained.
4. If the request fails, the previous value is restored and an error message is displayed.

Successful likes are tracked in memory to prevent repeated likes for the same case during the current page session.

This is a demonstration of optimistic UI updates and rollback, not a user-authenticated voting system.

### 3.9. Contact Form

The Contact page includes four fields:

- Full Name
- Email Address
- Subject
- Your Message

The form uses native HTML validation with attributes such as `required`, `pattern`, `minlength`, and `maxlength`.

Additional JavaScript validation checks trimmed input values before submission.

Valid submissions are sent using Axios and POST to the local json-server.

During submission, the button is disabled to prevent duplicate requests.

After a successful response, the form is cleared and a success message is displayed.

If the request fails, the entered values remain available and an error message is shown.

Contact submissions are stored in the `t4_contacts` collection of `api/db.json`.

## 4. JavaScript Architecture

The application follows a modular, class-based structure.

```text
src/
└── js/
    ├── api/
    │   ├── http.js
    │   └── endpoints.js
    ├── components/
    │   ├── ListView.js
    │   └── Paginator.js
    ├── core/
    │   ├── store.js
    │   └── utils.js
    ├── pages/
    │   ├── caseStudies.js
    │   └── contact.js
    ├── router/
    │   └── HashRouter.js
    ├── services/
    │   └── ItemService.js
    └── main.js
```

### Main JavaScript Components

| File | Responsibility |
|---|---|
| `api/http.js` | Configures the Axios HTTP client |
| `api/endpoints.js` | Stores API endpoint paths |
| `services/ItemService.js` | Provides GET, POST, and PATCH operations with caching |
| `components/ListView.js` | Dynamically creates case study cards |
| `components/Paginator.js` | Handles page navigation |
| `router/HashRouter.js` | Processes hash-based routes |
| `pages/caseStudies.js` | Coordinates the case library, filters, pagination, details, and likes |
| `pages/contact.js` | Validates and submits the contact form |
| `core/store.js` | Provides a reusable state management utility |
| `core/utils.js` | Contains utilities from the starter template |
| `main.js` | Imports SCSS and initializes page-specific JavaScript |

## 5. REST API and Database

The project uses a local json-server with the existing starter-template database and route configuration.

The relevant files are:

```text
api/
├── db.json
├── routes.json
└── API_MAP.md
```

The selected assignment topic is **Topic 4 — IT Consulting Landing + Case Library**.

### Database Collections

| Collection | Purpose |
|---|---|
| `t4_services` | IT consulting services |
| `t4_cases` | Project case studies |
| `t4_team` | Team information |
| `t4_contacts` | Contact form submissions |

The database contains four NexaTech services and 12 demonstration case studies.

Other topic collections from the provided starter template are preserved.

### API Endpoints

The API uses `http://localhost:5174` as its base URL.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/topic4/services` | Retrieve services |
| GET | `/topic4/services/:id` | Retrieve a specific service |
| GET | `/topic4/cases` | Retrieve case studies |
| GET | `/topic4/cases/:id` | Retrieve a specific case study |
| GET | `/topic4/team` | Retrieve team records |
| POST | `/topic4/contacts` | Save a contact message |
| PATCH | `/topic4/cases/:id` | Update the like count |

The API routes are mapped to collections in `api/db.json` through `api/routes.json`.

API data is stored in JSON format. No external database or production backend is required for the local laboratory demonstration.

## 6. SCSS Architecture

The project follows the 7-1 SCSS architecture with a single `main.scss` entry point.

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
    │   ├── _case-card.scss
    │   ├── _pagination.scss
    │   └── _case-filters.scss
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

The directories have the following responsibilities:

- **abstracts** — SCSS variables, functions, and mixins.
- **base** — reset, typography, utilities, animations, and print styles.
- **components** — reusable interface components, cards, buttons, filters, and pagination.
- **layout** — header, footer, and grid layout.
- **pages** — page-specific styles.
- **themes** — reserved for theme-specific styles.
- **vendors** — reserved for external stylesheets.

SCSS modules are connected using `@use`.

### SCSS Variables, Functions, and Mixins

The design system includes shared values for colors, typography, spacing, container widths, border radii, and breakpoints.

The project includes the `rem()` and `color-mix()` functions, as well as reusable mixins for:

- Containers and Flexbox layouts
- CSS Grid
- Typography
- Responsive media queries
- Custom 12-column grids with gutters

### Responsive Design

The interface supports:

- Mobile layouts at 360–390px
- Tablet layouts from 768px
- Desktop layouts from 1280px
- Wider desktop screens, including 1440px

### Animations and Accessibility

The application includes the `appear`, `fade`, and `slide` keyframe animations.

The `prefers-reduced-motion` media query disables selected animations and transitions for users who request reduced motion.

### Print Styles

Print-specific CSS uses `@media print` to hide unnecessary interactive elements, improve readability, reduce decorative backgrounds, and minimize unwanted page breaks.

## 7. Getting Started

### Requirements

- Node.js
- npm
- A modern web browser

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

### Run the Application

Start Vite and json-server together:

```bash
npm run dev:vite
```

The script launches both processes through `concurrently`.

Typical development addresses:

| Service | Address |
|---|---|
| Vite | `http://localhost:5173/NexaTech_Web/` |
| json-server | `http://localhost:5174` |
| Case Studies | `http://localhost:5173/NexaTech_Web/case-studies.html#/list` |
| Contact | `http://localhost:5173/NexaTech_Web/contact.html` |

If the default Vite port is occupied, Vite may select another available port. Use the actual address displayed in the terminal.

On Windows PowerShell, if `.ps1` execution is restricted, use:

```powershell
npm.cmd run dev:vite
```

### Run json-server Separately

To start only the API server:

```bash
npx json-server --watch api/db.json --routes api/routes.json --port 5174
```

On Windows PowerShell, use `npx.cmd` if necessary.

The API must be running for dynamic case study loading, detail views, likes, and contact form submissions.

## 8. Production Build

Create the production build:

```bash
npm run build:vite
```

Preview the production build:

```bash
npm run preview:vite
```

The Vite preview normally runs on port 4173, using the project base path `/NexaTech_Web/`.

The local json-server must also be running for API-dependent functionality during preview.

## 9. Validation and Testing

### ESLint

Run:

```bash
npm run lint
```

ESLint checks the JavaScript source files and Vite configuration.

### Production Build

Run:

```bash
npm run build:vite
```

The final Laboratory Work 4 checks completed successfully:

- ESLint finished without code errors.
- Vite generated the four HTML pages.
- JavaScript and SCSS were compiled successfully.

The installed ESLint configuration and Sass tooling may display deprecation warnings that do not prevent a successful build.

### Functional Testing

The main testing scenarios are:

| Feature | Verification |
|---|---|
| API | GET requests return services and case studies |
| Case list | Case cards are created from API records |
| Search | Searching by project title or description changes the results |
| Filtering | Selecting an industry restricts the displayed cases |
| Sorting | Selecting a sort order rearranges the results |
| Pagination | Four cases appear per page, with functional navigation |
| Hash routing | Opening `#/item/8` displays project 8 |
| Caching | Reopening the same case avoids an additional GET request within the same page session |
| Loading/Error | Informative messages appear during loading or failed requests |
| Contact form | Valid data is sent by POST and stored in the database |
| Validation | Invalid form input prevents submission |
| Optimistic likes | The displayed count updates before the PATCH response |
| Rollback | A failed PATCH restores the previous like count |

The contact form POST request, case study API responses, hash routing, pagination, and failed-like rollback were exercised during development.

## 10. Published Website and Limitations

GitHub repository:

https://github.com/aailbeee/NexaTech_Web

GitHub Pages:

https://aailbeee.github.io/NexaTech_Web/

**Important:** GitHub Pages provides static hosting and does not run the local json-server backend.

The current API client points to `http://localhost:5174`. Therefore, API-dependent functionality on GitHub Pages is not available to visitors unless a compatible API server is running and accessible from their browser.

For the complete Laboratory Work 4 demonstration, clone the repository and use `npm run dev:vite` to run Vite and json-server locally.

The project uses educational demonstration data and is not intended as a production contact management or user authentication system.

## 11. Laboratory Work Progress

**Laboratory Work 1 — Figma Design**

Created the visual design system and responsive page layouts.

**Laboratory Work 2 — Semantic HTML**

Implemented four HTML pages, EJS partials, semantic structure, accessible navigation, and responsive images.

**Laboratory Work 3 — SCSS and Responsive Design**

Implemented SCSS architecture 7-1, BEM naming conventions, reusable components, custom mixins, responsive layouts, animations, utility classes, and print styles.

**Laboratory Work 4 — JavaScript and API**

Implemented Axios integration with json-server, class-based DOM rendering, search, filtering, sorting, pagination, hash routing, in-memory caching, loading/error states, validated contact form submissions, and optimistic likes with rollback.

## 12. Conclusion

NexaTech demonstrates the development of a multi-page website across four Web Technologies laboratory assignments.

The final application combines semantic HTML, reusable templates, responsive SCSS styling, modular JavaScript, and local REST API interaction.

The Case Studies page supports interactive data exploration and detailed project views, while the Contact page demonstrates validated form submission and API-based data storage.

The project also demonstrates advanced JavaScript concepts including caching, hash routing, asynchronous operations, state management, and optimistic UI updates.

## Author

Educational project developed using the provided Web Technologies starter template.