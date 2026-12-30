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
| Projects | The Asteroid Belt with a blue-violet nebula and distant rocks |
| Books | The Rift, a floating castle beneath a blue rift in a violet sky |
| Games | The Neon Frontier, a synthwave sunset beyond violet mountains |
| Contact | The Last Transmission, a deep-space radio telescope at sunrise |

### Readability and interaction

- [x] Use the shared `ResponsiveBackground` component on Home, Projects, Games and Contact.
- [ ] Optimize the remaining Midnight Orbit artwork on About, Work Experience, individual project pages and Books. Size variants for the actual rendered crop and pixel density, verify image selection on phones through 4K, and check that each landscape downloads only once.
- Keep moving objects away from text and controls. Use opaque reading surfaces where needed. Check contrast against the brightest part of the background.
- Explore cached nebula artwork, faint twinkling stars, rare shooting stars and slowly rotating asteroids with parallax. Let the pointer repel rocks and clicks split them into fragments without interfering with links, scrolling or text selection.
- Respect reduced motion, limit mobile rendering costs and pause background work in hidden tabs.
- Foreshadow the [game sightings](easter-eggs.md) on the homepage. Try Voyager with a glint of its Golden Record, a distant blue Earth or a rare chicken astronaut. Keep the invasion reveal for the game.

### Projects · The Asteroid Belt

1. Merge Portfolio and Other projects at `/projects`. Redirect the old URLs to the collection and its book banner respectively. Preserve `/books` and assign permanent numeric IDs to existing `/project/:id` links. Keep Games separate.
2. Build a diagonal belt of distant rocks against a blue-violet nebula. Concentrate detail around the heading and keep the reading area quiet.
3. Give software cards large previews, visible titles and short descriptions, shared TechnologyBadge components and subtle project-specific accents. Support keyboard focus and single-tap navigation. Aim for three columns on desktop, two on tablets and one on phones.
4. Feature Island Of Peace near the top in a wide banner with the portrait cover, violet glow, teaser and a link to Books.
5. Share the homepage asteroid physics and artwork. Try six foreground rocks on desktop, cursor momentum, collisions and click-to-split fragments. Experiment with gentle deflection around cards and a faint border ripple on impact. Keep rocks clear of text and links. Limit mobile motion to the heading.
6. Modernize individual project pages, then Books, in separate reviews.
7. Hide crystals inside rare asteroids and a **golden chicken fossil** inside an exceptionally rare one.

During visual polish, render the Asteroid Belt at 8K in Blender 5.3 (installed locally). Use a reproducible Python script with `bpy` in background mode. MCP is optional for interactive editing. Preserve the diagonal composition, blue-violet nebula and dark space behind the heading. Compare a test render of the left foreground rocks at native 4K with the current artwork before rendering the full scene. Export responsive WebPs offline and keep the interactive asteroids separate.

Keep a single collection while there is only one book alongside the software. Revisit All, Software, Books and Research filters when the collection grows. Only show populated categories.

After website modernization and the next game development phase, revisit research papers on Elasticsearch nested mappings and query performance. Design research cards around a real benchmark graph, a concise question or finding, topic tags and links to the paper and reproducible benchmark code.

### Games · The Neon Frontier

Keep the three playable routes and the shared Midnight Orbit heading and footer. Load game engines, Unity builds and soundtracks only when someone launches a game. Keep Gladius development-only until release.

1. **Arcade layout.** Frame Games with a striped sunset, a ringed planet, violet mountains and a neon perspective grid. Use Audiowide for game titles. Feature Thrust Away! above Tetris and Froggers, stacking on phones.
2. **Thrust Away!** Design a cinematic banner with Saturn, distant Moon and Mars, the ship approaching a glowing gate and a sneaky chicken astronaut. Keep the warm arcade lettering from Home and compose a smaller version for phones.
3. **Arcade cards.** Give Tetris cyan and violet blocks and Froggers an emerald forest. Later explore pink and orange tire trails for Neon Drifter and sparks and embers for Gladius.
4. **Platform support.** Add device icons and explain the desktop requirement for Froggers before loading Unity on a phone. Keep every action accessible without hover.
5. **Personal best.** Use the existing local scores for Thrust Away! to show levels completed and elapsed time only when a run exists.
6. **Motion.** Try thrusters, a pulsing gate, speeding stars, a rotating chicken, falling blocks and a hopping frog. Keep sky effects occasional and lightweight. Respect reduced motion and avoid autoplay audio.
7. **Chicken Mode.** While hovering over Thrust Away!, send chicken astronauts across the sunset, change the heading to Chicken Arcade and reveal a golden chicken in pixel sunglasses. Fade back to Games on pointer exit. On devices without hover, play once per visit after 1.2 seconds with at least 60% of the sunset visible. Fade back after five seconds and allow unlimited replays by tapping Games. Keep links usable throughout and respect reduced motion.

### Contact · The Last Transmission

1. **Landscape and typography.** Frame a radio telescope inspired by NASA's Deep Space Network against a blue planet, a mountain sunrise and a quiet starfield. Keep the shared heading alignment and footer. On phones, place the landscape above the contact links.
2. **Communication channels.** Give LinkedIn, WhatsApp and Messenger glass panels, recognizable icons and subtle brand accents. Share common URLs with the footer while keeping Facebook and Messenger distinct.
3. **Antenna.** Turn the dish toward a different part of the sky on hover or keyboard focus. Emit soft blue waves for LinkedIn, green for WhatsApp and violet-pink for Messenger. Add occasional red beacon lights. On touchscreens, let the antenna scan automatically and keep each link a single tap away.
4. **Transmissions.** Track a passing Voyager and let the Golden Record flash in reply. Occasionally show a small hologram decoding an incoming transmission from an unknown origin. Reveal a pixelated chicken astronaut in golden sunglasses before the signal cuts out.

Keep the links usable throughout. Respect reduced motion, pause background activity in hidden tabs and avoid autoplay audio.

### Books · The Rift

Keep /books, the original cover, synopsis, PDF and EPUB, review links and support destinations. Review each step separately.

1. **Layout and navigation.** Blend a floating island and warm castle lights into Midnight Orbit. Use the blue spire from the cover, a pale gold Cinzel title, a saga label, author credit and a subtle chapter ornament. Return to the book banner at /projects#books. Place downloads ahead of the synopsis on phones.
2. **Cover.** Check the PDF and EPUB for a higher-resolution original before enlarging the cover. Try page edges, a spine, violet and gold lighting and gentle pointer perspective. Keep the book still on touchscreens and with reduced motion.
3. **Downloads and reader links.** Distinguish PDF (fixed layout) from EPUB (adjustable text) with format icons and current file sizes. Fetch files only on request. Keep Goodreads and Amazon reviews secondary, along with PayPal and Patreon support and the beer invitation.
4. **Magic.** Try faint golden wisps near the castle that follow the pointer, fade and reveal a rune on activation. Agree on the lore with Krystian before introducing runes, mana beasts or other story details. Protect reading, scrolling and reduced motion.
5. **Later reading feature.** Offer the first chapter in a distraction-free reader with adjustable font size, accessible without downloading the full novel.

### About · Low Earth Orbit

Keep the current words, section order, photographs and captions during the visual work. Review each step separately.

1. **Atmosphere and typography.** Frame the introduction with a sunlit Earth, faint city lights and sparse static stars. Keep the sky dark behind left-aligned text, with pale blue emphasis that wraps naturally. Check the first screen on iPhone SE and wide desktops.
2. **Photo gallery.** Replace Banner with AboutGallery using React and native CSS scroll snap. Keep all five uncropped photos, their order and the manual controls. Pair each photo with its caption and descriptive alt text. Add swipe, keyboard navigation, pagination, visible focus and reduced motion. Reserve space to avoid layout shifts. Request only the first image initially. After it loads and decodes, fetch neighbors one at a time as needed, prioritizing explicit navigation. Handle a failed first image without blocking navigation. Verify request order and first-photo timing with an empty cache and a throttled connection.
3. **Professional sections.** Refine section links, experience, skills and education together. Use navy surfaces and consistent spacing. Keep company logos legible and technology colors recognizable.
4. **Personal touches.** Polish hobbies for touch and keyboard use. Review the whole page on small screens. Consider a rare satellite pass near Earth only if it leaves the text undisturbed.

## 4. Show engineering judgment

### Engineering foundations and AI-assisted engineering

This is a priority for the later copy review. Use both pages, with different levels of detail.

- **About** should connect the foundations built before widespread AI adoption (backend design, search performance, deployment and mentoring) to how Krystian works today. Explain where he delegates work and where he applies engineering judgment, review and testing.
- **Work experience** should show specific examples in the relevant roles. Cover Claude and Codex, agent orchestration, MCP integrations, reusable skills and project rules through decisions and outcomes. Confirm the role and contribution before attributing any tool to a job.
- Consider a security case study on working with Artex as a white hat, from authorized findings through remediation and verification. Confirm the name, scope, outcomes and what can be shared before publishing. Omit sensitive details.

### Technical case studies

During the later content review, expand selected project pages into case studies. Keep the existing descriptions during the visual redesign. Try the Movies API first.

- **Challenge.** Describe the user need, constraints and Krystian’s own contribution.
- **Architecture.** Show how the client, Django API, external movie data and private database fit together. Use a diagram or annotated screenshots where useful.
- **Engineering decisions.** Explain why Django, JWT and Azure were chosen, what alternatives were considered and which trade-offs mattered. Include validation and outcomes where evidence is available.
- **Lessons learned.** Revisit the original choices from a senior engineer’s perspective. Explain what still holds up, what would change today and why.

Keep source links visible. Add live demos, playable games or documentation only where available. Consider multiple previews for diagrams, screenshots and short demonstrations.

### Other copy and portfolio work

- [ ] Introduce Krystian as a Senior Software Engineer. Feature one engineering story and a Play action. Keep CV and contact accessible. Review CV, dates and titles together.
- [ ] Start with a real Elasticsearch or JVM performance decision from the Stibo experience. Describe the constraint, alternatives, personal contribution, validation and outcome. Use only confirmed, publishable details. Add a second story about architecture or mentoring.
- [ ] Keep older projects in an archive with stable links. Check keyboard navigation, reduced motion, contrast and mobile layouts.

## 5. English and Polish localization

- [x] Keep English as the default. Translate the portfolio pages, project details, book page, games catalogue, metadata and accessibility labels into Polish.
- [x] Place EN / PL on the right of the desktop navigation and next to the mobile menu button. Use English and Polski as accessible names.
- [x] Preserve existing routes. Share Polish links with `?lang=pl` or explicitly select English with `?lang=en`. Remember the choice locally and retain section anchors.
- [ ] Review translation of in-game content separately. Thrust Away!, the Unity game and downloadable documents keep their original language.
- [ ] Review Polish phrasing and technical terms with Krystian. Check diacritics, longer labels, keyboard navigation and narrow screens before publishing.

### Migration to i18next

Review each step separately. Keep IDs, paths, links, images, technologies and ordering in TypeScript. Store copy in matching English and Polish JSON files under `src/i18n/locales/{en,pl}/`. Use stable keys independent of display names and array positions.

1. **Infrastructure.** Connect i18next and react-i18next to the existing URL and saved preference. Use English fallback, type keys from English resources and validate translation coverage and interpolation variables in CI. Respect each language's plural forms.
2. **Navigation and Home.** Move shared labels into `common.json` and the introduction into `home.json`. Use `Trans` for rich text so each language can reorder highlighted phrases naturally.
3. **About and Work Experience.** Move professional copy, gallery captions and accessibility labels into `about.json` and `experience.json`. Retain stable section anchors and company IDs.
4. **Projects and Books.** Use `projects.json` and `books.json` for cards, details, metadata and the synopsis. Keep public project IDs unchanged.
5. **Games and Contact.** Move the catalogue, page controls and contact copy into `games.json` and `contact.json`. Remove the transitional translation branches once all callers have migrated.
6. **Editorial review.** Review Polish wording with Krystian, including technical terminology and humor. Recheck keyboard access, narrow layouts, language switching and bookmarked sections.
