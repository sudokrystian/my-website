# Portfolio website roadmap

Keep the React and Vite site on Firebase. Give visitors two clear paths from the homepage, one into engineering case studies and one straight into a playable game. See the [game roadmap](GAME-ROADMAP.md) for Thrust Away!, Neon Drifter and Unreal Engine.

## 1. Establish a reliable baseline

- [x] Record the original baseline using the available Node 24 runtime. Lint, 71 tests and build passed. Type checking caught a particle configuration error and formatting flagged 54 files.
- [x] Replace Create React App declarations with Vite types and check app and tooling configs together.
- [x] Share the Node version between development and CI. Check pull requests and restrict live deployment to main pushes.
- [x] Keep Gladius available only in development. Confirm the production build excludes the prototype and its URL renders the missing-page view.

## 2. Upgrade the toolchain and runtime

- [x] Upgrade to React 19, Router 7, Vite 8, Vitest 5, ESLint 10 and matching Three runtime and types. Stay on TypeScript 6.0 and Sass 1 until their consumers support newer major versions.
- [x] Verify a clean install and rerun npm audit. The original 29 findings dropped to zero.
- [x] Check the homepage, games catalogue, Tetris and Unity startup in a production preview.
- [ ] Before the next deployment, check real device controls and Firebase cache headers for the large Unity assets.

## 3. Midnight Orbit

Review each step separately. Preserve the existing URLs and leave professional copy for last.

1. Refresh navigation with the white SK logo, a midnight blue bar, a cyan active indicator and a keyboard-accessible mobile menu.
2. Review the homepage layout with the current portrait, Thrust Away! and CV buttons.
3. Prototype the shared space background. Keep the centre calm and put the brightest clouds near the edges. Test readability with real portfolio cards and long experience entries.
4. Adapt one page at a time. Review the footer and shared components for consistency.

### Palette

Use midnight blue `#0D203D` for navigation, deep space `#070F21` for the background and the existing brand blue `#205081` for emphasis. Use `#F1F6FF` for headings, `#C0D0E7` for body text, `#81CDFF` for highlights, `#74D7FF` for interaction and `#7046C9` for nebula accents.

| Page | Region |
| --- | --- |
| Home | Blue and violet nebula with an occasional Voyager flyby |
| About | Quiet stars and a distant Earth |
| Work experience | Deep space with minimal motion |
| Portfolio | Blue nebula and sparse asteroids outside the cards |
| Other projects | Violet clouds |
| Games | A livelier asteroid belt |
| Contact | Sunrise over a distant planet |

### Readability and interaction

- Keep moving objects away from text and controls. Use opaque reading surfaces where needed. Check contrast against the brightest part of the background.
- Explore cached nebula artwork, faint twinkling stars, rare shooting stars and slowly rotating asteroids with parallax. Let the pointer repel rocks and clicks split them into fragments without interfering with links, scrolling or text selection.
- Respect reduced motion, limit mobile rendering costs and pause background work in hidden tabs.
- Foreshadow the [game sightings](easter-eggs.md) on the homepage. Try Voyager with a glint of its Golden Record, a distant blue Earth or a rare chicken astronaut. Keep the invasion reveal for the game.

## 4. Show engineering judgment

- [ ] Introduce Krystian as a Senior Software Engineer. Feature one engineering story and a Play action. Keep CV and contact accessible. Review CV, dates and titles together.
- [ ] Start with a real Elasticsearch or JVM performance decision from the Stibo experience. Describe the constraint, alternatives, personal contribution, validation and outcome. Use only confirmed, publishable details. Add a second story about architecture or mentoring.
- [ ] Keep older projects in an archive with stable links. Check keyboard navigation, reduced motion, contrast and mobile layouts.
