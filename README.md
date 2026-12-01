# Personal Developer Portfolio

A lightweight, responsive, and accessible personal portfolio website built with **Vue 3** and **Vite**, designed to showcase software development, Python, Data Science, and Artificial Intelligence work.

## Purpose

This portfolio provides recruiters, hiring managers, and collaborators with a clean, fast-loading overview of your background, technical skill set, work experience, projects, education, and contact channels—without heavy UI frameworks or unnecessary runtime dependencies.

## Technologies Used

- **Vue 3** (`<script setup>` Composition API)
- **Vite** (fast development server and production bundler)
- **JavaScript (ES Modules)**
- **HTML5** (semantic landmarks and accessible markup)
- **CSS3** (custom properties, responsive layout, zero external UI libraries)
- **GitHub Actions** (automated build and deployment to GitHub Pages)

> **Architecture note:** Vue Router is intentionally omitted because a single-page portfolio with semantic anchor navigation (`#about`, `#skills`, `#experience`, `#projects`, `#education`, `#contact`) stays faster, simpler to maintain, and avoids SPA routing workarounds on GitHub Pages.

## Features and Sections

The application is structured into modular, independently maintainable components:

1. **Navbar** — Responsive navigation bar with smooth section links.
2. **Hero** — Name, professional headline, short introduction, profile photo, and primary links.
3. **About Me** — Background, areas of interest, and career direction.
4. **Technical Skills** — Categorized programming languages, frameworks, databases, and tools.
5. **Experience** — Professional roles, timelines, and key responsibilities.
6. **Projects** — Project summaries, technology stacks, GitHub repository links, and live demos.
7. **Education** — University degree(s), academic details, and certifications.
8. **Contact** — Professional email, LinkedIn, GitHub, and resume access.

## Project Folder Structure

```text
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml       # Automated GitHub Pages deployment workflow
├── public/
│   ├── favicon.svg          # Site icon served at the root
│   ├── images/              # Static public images (e.g., Open Graph image)
│   └── resume.pdf           # Add your resume PDF here when ready
├── src/
│   ├── assets/
│   │   ├── images/          # Component-bundled images processed by Vite
│   │   └── styles/
│   │       ├── reset.css    # Minimal modern CSS reset
│   │       ├── variables.css# Design tokens (colors, typography, spacing)
│   │       └── main.css     # Global base styles and layout utilities
│   ├── components/
│   │   ├── Navbar.vue
│   │   ├── Hero.vue
│   │   ├── About.vue
│   │   ├── Skills.vue
│   │   ├── Experience.vue
│   │   ├── Projects.vue
│   │   ├── Education.vue
│   │   └── Contact.vue
│   ├── App.vue              # Root layout composing portfolio sections
│   └── main.js              # Vue application entry point
├── .env.example             # Safe template for environment variables
├── .gitignore               # Excludes dependencies, build artifacts, secrets, and OS/IDE files
├── index.html               # HTML entry document
├── package.json             # Project metadata, scripts, and dependencies
├── package-lock.json        # Deterministic dependency lockfile
├── vite.config.js           # Vite configuration with configurable base path
└── README.md
```

## Prerequisites

Make sure you have the following installed:

- **Node.js** (v20.19+ or v22+ recommended)
- **npm** (v10+ recommended, bundled with Node.js)

Verify your installed versions:

```bash
node -v
npm -v
```

## Installation

1. Clone the repository:

```bash
git clone https://github.com/USERNAME/REPO_NAME.git
cd REPO_NAME
```

2. Install dependencies:

```bash
npm install
```

## Running Locally

Start the Vite development server with hot module replacement:

```bash
npm run dev
```

Open the local URL printed in the terminal (typically `http://localhost:5173/`).

## Building for Production

Compile and bundle the application into the `dist/` directory:

```bash
npm run build
```

## Previewing the Production Build

Serve the compiled `dist/` directory locally to verify the production output before pushing:

```bash
npm run preview
```

If you are testing with a non-root base path (such as `/portfolio/`), copy `.env.example` to `.env` or pass `VITE_BASE_PATH` at build time:

```bash
# macOS / Linux
VITE_BASE_PATH=/portfolio/ npm run build
npm run preview

# Windows PowerShell
$env:VITE_BASE_PATH="/portfolio/"; npm run build; Remove-Item Env:VITE_BASE_PATH
npm run preview
```

## GitHub Pages Deployment

This repository includes a pre-configured workflow at `.github/workflows/deploy.yml` that automatically builds and deploys the site whenever changes are pushed to the `main` branch (or when triggered manually via **workflow_dispatch**).

### Configuring the Vite Base Path

GitHub Pages serves project repositories from a subpath rather than the domain root:

- **Project site** (`https://USERNAME.github.io/portfolio/` or `https://USERNAME.github.io/danish-portfolio/`):
  `base` in `vite.config.js` must match `/<repository-name>/` (with leading and trailing slashes).
- **User/Organization root site** (`https://USERNAME.github.io/`):
  `base` must be `/`.

In `vite.config.js`, the `base` option is configurable via `VITE_BASE_PATH`:

```js
const rawBase = process.env.VITE_BASE_PATH || env.VITE_BASE_PATH || '/'
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`
```

During GitHub Actions runs, `.github/workflows/deploy.yml` automatically sets:

```yaml
VITE_BASE_PATH: /${{ github.event.repository.name }}/
```

> **Note:** If you deploy this repository as a root user site named `<USERNAME>.github.io`, update `VITE_BASE_PATH` in `.github/workflows/deploy.yml` to `/`.

### Enabling GitHub Pages in Repository Settings

1. Push your code to the `main` branch on GitHub.
2. Open your repository on GitHub and go to **Settings** -> **Pages**.
3. Under **Build and deployment** -> **Source**, select **GitHub Actions**.
4. Go to the **Actions** tab to watch the **Deploy Portfolio to GitHub Pages** workflow run.
5. Once complete, your site will be live at `https://USERNAME.github.io/REPO_NAME/`.

## Updating Content, Images, and Resume

- **Section content:** Edit the corresponding component inside `src/components/` (or a dedicated data module if you choose to separate data from markup).
- **Images:**
  - Place images imported directly inside components (such as project thumbnails or profile photos) in `src/assets/images/` so Vite optimizes and hashes their filenames.
  - Place static files referenced by fixed paths (such as `favicon.svg` or Open Graph previews) in `public/images/`.
- **Resume:** Place your PDF file at `public/resume.pdf` and link to it using Vite's `import.meta.env.BASE_URL` (for example, `${import.meta.env.BASE_URL}resume.pdf`) so the link works regardless of the configured `base` path.

## Environment Variables and Security Notes

- **Never commit secrets or real `.env` files.** `.gitignore` excludes `.env`, `.env.*`, `*.local`, `*.pem`, and `*.key` while keeping `.env.example` tracked as a safe template.
- **Client-side exposure:** Any environment variable prefixed with `VITE_` is embedded into the static client bundle at build time and is publicly visible in the browser. Only store non-sensitive configuration (like `VITE_BASE_PATH`) in `VITE_*` variables—never API keys, tokens, or private credentials.

## License

This project does not currently have a chosen license. Add a `LICENSE` file (for example, the [MIT License](https://choosealicense.com/licenses/mit/)) before publishing or accepting external contributions.

## Author & Contact

- **Name:** Danish Sawant *(update as needed)*
- **GitHub:** [https://github.com/USERNAME](https://github.com/USERNAME)
- **LinkedIn:** [https://www.linkedin.com/in/USERNAME](https://www.linkedin.com/in/USERNAME)
- **Email:** `your.email@example.com`
