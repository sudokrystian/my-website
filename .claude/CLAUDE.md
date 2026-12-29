# Krystian's Portfolio Website

Personal portfolio site built with React 18 + TypeScript + Vite. Deployed to Firebase Hosting via GitHub Actions CI/CD.

## Commands

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run test         # Run tests in watch mode
npm run test:run     # Run tests once (CI)
npm run lint         # ESLint check
npm run lint:fix     # ESLint auto-fix
npm run format       # Prettier format
npm run format:check # Prettier check
```

All of `lint`, `test:run`, and `build` must pass before deploying. The CI pipeline runs them in that order.

## Architecture

- **Routing**: React Router v6 with lazy-loaded pages via `React.lazy()` + `Suspense` in `RouterConfig.tsx`
- **Styling**: SCSS modules per component, global styles/variables in `main.scss`. Bootstrap is imported but used minimally.
- **Icons**: `react-icons` library exclusively. Do NOT use Font Awesome — it was removed for bundle size reasons (saved ~1.5MB).
- **Particles**: `@tsparticles/react` v3 with `@tsparticles/slim`. Canvas is capped at 2560px width for 4K performance. Used on Home, Portfolio, and Games pages.
- **Games**: Tetris is a custom React implementation. Froggers is a Unity WebGL game via `react-unity-webgl`.

## Key conventions

- **Component files**: PascalCase (`Home.tsx`, `SkillBox.tsx`)
- **SCSS files**: lowercase/kebab-case matching the page or component (`home.scss`, `skill-box.scss`)
- **Page layout**: Keep the route entry at the page root. As a page grows, group its local files in `components/`, `assets/`, `styles/` and `tests/` as needed. Give substantial page-specific logic its own descriptive folder.
- **Shared modules**: Keep portfolio and career data in `src/shared/data/` and technology icons and badge definitions in `src/shared/technologies/`. Reusable React components live in `src/components/`.
- **No `<br />` for layout**: Use CSS margins/padding. Multi-paragraph text uses `\n\n` split into separate `<p>` tags.
- **No buttons inside links**: Style `<Link>` or `<a>` directly with button classes.
- **Accessibility**: Interactive elements must be `<button>` or `<a>`, not `<div onClick>`. All icon-only links need `aria-label`. Images need descriptive `alt` text.

## Testing

- **Framework**: Vitest + React Testing Library + jsdom
- **Setup**: `vitest.config.ts` merges with `vite.config.ts`. Global setup in `src/test/setup.ts`.
- **Pattern**: Shared components keep their tests alongside the component. Larger pages such as About and Periapsis use a local `tests/` folder.
- **Mocking**: Components using particles, Unity, or SVG imports (`*.svg?react`) must be mocked in tests. Lazy-loaded route tests use `findByText` (async) instead of `getByText`.
- **Tetris game logic**: Pure functions extracted to `tetrisHelpers.ts` for unit testing. The component uses `useRef` for mutable game state to avoid stale closures in intervals/event handlers.

## Project structure

```
src/
  Main.tsx              # Entry point (StrictMode, BrowserRouter)
  App.tsx               # Header + RouterConfig + Footer
  RouterConfig.tsx      # Lazy-loaded routes with Suspense
  main.scss             # Global styles and variables
  shared/
    data/
      experienceData.ts   # Work experience and education
      projectData.ts      # Portfolio project data
    technologies/
      techIcons.ts        # Technology icons and labels
      technologyBadges.ts # Badge colors and image fallbacks
  components/
    header/             # Fixed navbar with mobile hamburger menu
    footer/             # Social media links
    skill-box/          # Technology pill badges
    project-card/       # Portfolio project cards
    particles/          # tsparticles background (capped at 2560px)
    falling-blocks/     # CSS-only falling tetromino animation (unused POC)
  pages/
    home/
      Home.tsx          # Route entry point
      assets/           # Nebula, asteroids, Voyager and button artwork
      components/       # React components for the landing page
      motion/           # Asteroid field, physics and cursor interaction
      styles/           # Page and asteroid styles
      tests/            # Page and physics tests
    about/              # Bio, experience summary, skills, education, hobbies
      About.tsx         # Route entry point
      assets/           # Earth artwork (shared stars live in src/assets)
      components/       # Gallery, section navigation, skills and hobbies
      styles/           # Page and component styles
      tests/            # Page and gallery tests
    experience/         # Detailed work experience with tech images
    portfolio/          # Project cards grid with particles background
    project/            # Single project detail (navigates via location.state)
    contact/            # Contact methods
    books/              # Book showcase with download links
    games/
      Games.tsx         # Game hub listing
      tetris/           # Custom React Tetris game
      froggers-game/    # Unity WebGL game wrapper
    error/              # 404 page
```

## CI/CD

GitHub Actions workflow at `.github/workflows/firebase-deployment.yml`. Triggers on push to `main`. Uses `npm ci --maxsockets 3` to avoid runner resource exhaustion. Pipeline: install -> lint -> test -> build -> deploy to Firebase.

## Things to watch out for

- The `package-lock.json` must use the public npm registry (`registry.npmjs.org`), not private registries. If regenerating, run: `npm install --registry https://registry.npmjs.org`
- tsparticles on 4K screens: canvas is capped at 2560px via CSS wrapper. Don't set `detectRetina: true`.
- Tetris game state uses `useRef` mirrors alongside `useState` — both must be kept in sync. The refs are read inside `useCallback` handlers to avoid stale closures.
