# Portfolio and game development roadmap

Keep the React and Vite site on Firebase. Give visitors two clear paths from the homepage, one into engineering case studies and one straight into a playable game. Use the first browser game to find a mechanic worth exploring in Unreal.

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

## 3. Prototype a gravity racer

**Thrust Away!** (internal name Periapsis) starts with First Flight around the Moon and Martian Orbit around Mars. Both use the same flight physics.

**Next game task after the website refresh** — give each planet and the Moon its own gravitational strength. Playtesters liked the current difficulty curve. Preserve it as the baseline.

- [ ] Before tuning, record representative flights, clear times and close calls with chickens for each existing level.
- [ ] Tune one level at a time. Adjust gate positions and chicken trajectories and timing to suit the new gravity. Check that the predicted path still matches the flight.
- [ ] Compare against the baseline on keyboard and touch, then playtest with people familiar with the current levels before moving on.

**Campaign idea for review** — six Solar System levels followed by a final boss in open space beyond the Solar System.

See [space Easter eggs and the Golden Record conspiracy](easter-eggs.md) for the story reveal and optional sightings by level.

- [x] Introduce the alien invasion and the goal of escaping the Solar System alongside the launch instructions in the **First Flight** briefing.
- Level 3, **Poultry in Motion** (Jupiter), introduces a chicken astronaut on alternating horizontal paths.
- Level 4, **Lord of the Wings** (Saturn), has five gates and a repeating sequence of horizontal crossings and diagonal dives. The rings are decorative. Chickens that hit Saturn burst into feathers.
- Level 5, **Uranus**, starts with a development-only planet preview. Review the artwork before adding the [golden chicken and lightning bolts](decisions/0002-uranus-pickups.md). Review collection separately before implementing short boosts and tuning a wider course.
- Leave level 6 and the boss mechanics open until we have more playtest feedback.

**Playtest** — watch five people without coaching. Aim for four to clear a gate within a minute and three to voluntarily retry. Record where they lose control. If drifting feels better than orbit planning, try a neon time trial with the same gates and scoring.

**Implementation** — use Canvas 2D and a pure TypeScript simulation with fixed steps, capped catch-up and recorded inputs. Test gravity, collisions, gate order, scoring and restart. React owns menus and lifecycle. Pause on blur, clear held inputs and dispose listeners and animation frames on exit.

**Release** — add touch and keyboard controls, local best runs and a ghost replay. Target 60 fps on named test devices and a restart under one second. Drive cards and lazy routes from shared game metadata, preserving existing URLs. Extract shared game utilities only after a second game needs them.

## 4. Prove the UE5 and MCP workflow

Start a small integration spike once the browser loop is playable. Keep editor automation local and separate from the deployed site.

1. Identify the installed UE5 version, editor project and MCP client. Evaluate bridge compatibility, supported operations and maintenance before choosing a dependency.
2. Use a disposable project under version control. First read the active map and selected actors. Then create a test gate in a scratch level, inspect its transform, undo and verify the original state. Keep arbitrary command execution outside the initial tool set.
3. Rebuild one playable orbit in UE5. Compare against recorded browser inputs and sampled positions within a tolerance. Share level data and tuning values where useful. Keep per-frame physics inside the engine.
4. Publish a short capture and technical write-up alongside the browser game. Decide on distribution after measuring build size, latency and hosting cost. Revisit Gladius as a separate project after this milestone.

## 5. Show engineering judgment

- [ ] Introduce Krystian as a Senior Software Engineer. Feature one engineering story and a Play action. Keep CV and contact accessible. Review CV, dates and titles together.
- [ ] Start with a real Elasticsearch or JVM performance decision from the Stibo experience. Describe the constraint, alternatives, personal contribution, validation and outcome. Use only confirmed, publishable details. Add a second story about architecture or mentoring.
- [ ] Keep older projects in an archive with stable links. Check keyboard navigation, reduced motion, contrast and mobile layouts.
