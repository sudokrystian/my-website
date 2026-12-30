# Game development roadmap

Use the first browser game to find a mechanic worth exploring in Unreal. Track the [Midnight Orbit website refresh](ROADMAP.md) separately.

## Thrust Away!

**Thrust Away!** (internal name Periapsis) uses inverse-square gravity. Playtesters liked the current difficulty curve. Keep it as our reference while giving each world its own character.

### Flight instruments and onboarding

- [ ] Compare level times with the player’s personal best. Record gate splits for the best completed run of each level, show time gained or lost at each gate with signed differences and color, and compare final times on the completion banner. Celebrate the first finish when there is no previous time. Keep practice runs separate.

- [ ] Introduce each planet in the previous mission-complete banner so players can read before launch without another pop-up. For Mars, explain that the game gives it 10% more gravity than the Moon and the ship speeds up as it falls, then slows as it climbs. Keep the Moon's opening briefing separate.
- [ ] Offer an optional **Flight Engineer Mode**. Toggle with H on desktop or a dedicated touch target on the HUD that won't fire the engine. Show live orbital speed and simulated acceleration, eccentricity, periapsis, apoapsis, escape speed and orbital period. Explain the simulation units and handle escape trajectories without a finite apoapsis or period. Keep the default HUD focused on piloting.

### Planetary gravity

- [x] Record representative flights before tuning. The course and chicken tests replay fixed inputs at 120 ticks per second. These are comparison runs, not speed records.
- [x] Configure gravity per course. Keep every multiplier at 1× pending review, including the Uranus preview.
- [ ] After review, try Mars around 1.10× with the existing gates. Keep the Moon at 1×. Keep thrust, steering and the asteroid belt fixed during the first comparison.
- [ ] Tune one level at a time. Adjust gate positions and chicken trajectories and timing to suit the new gravity. Check that the predicted path still matches the flight.
- [ ] Compare against the baseline on keyboard and touch, then playtest with people familiar with the current levels before moving on.
- [ ] Before releasing changed physics, separate old best runs from scores earned under the new rules.

| Course | Gate crossing ticks | Clear time | Closest chicken centre at a sampled tick |
| --- | --- | --- | --- |
| Moon | 286, 592 | 4.93 s | — |
| Mars | 297, 614, 818 | 6.82 s | — |
| Jupiter | 97, 441, 623, 840 | 7.00 s | 49.82 units |
| Saturn | 116, 321, 460, 645, 960 | 8.00 s | 33.63 units |

Use the [Moon](https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html) and [JPL planetary data](https://ssd.jpl.nasa.gov/planets/phys_par.html) as reference points. Try `(surfaceGravity / 1.62) ** 0.12` as a starting estimate. Allow individual overrides, especially for Jupiter. Lower-gravity levels can carry more chicken traffic. Stronger gravity should reward anticipating turns and planning gate approaches.

### Jupiter introduction for playtesting

- Experiment with atmospheric drag separately after tuning gravity and launch speed. Apply drag opposite the ship's motion only in a thin layer near Jupiter, increasing with density and speed squared. Let players use a shallow pass to brake, with a warning and plasma glow for deeper dives. Include drag in the trajectory preview and test recovery on touch and keyboard. Keep the Moon and Mars drag-free.
- Try a much stronger pull than the compressed 1.39× estimate. Give players room to clear the gates with smart burns and fewer hostile crossings. Check reaction time on touch screens.
- Before starting the clock, show a skippable warning. “Careful! Jupiter has the strongest gravity of any planet in the Solar System. Plan your turns early.”
- On the far side of the playfield, let a stray chicken drift into a visibly curving dive, accelerate into Jupiter and disappear in a squawk and a burst of feathers. Keep it outside the player's route and disable collisions with the ship.
- Skip the demonstration on retry. Respect mute and reduced motion. Keep the opening orbit, score timer and live chicken schedule independent of how long the player watches.

**Campaign idea for review** — six Solar System levels followed by a final boss in open space beyond the Solar System.

See [space Easter eggs and the Golden Record conspiracy](easter-eggs.md) for the story reveal and optional sightings by level.

- [x] Introduce the alien invasion and the goal of escaping the Solar System alongside the launch instructions in the **First Flight** briefing.
- Level 3, **Poultry in Motion** (Jupiter), introduces a chicken astronaut on alternating horizontal paths.
- Level 4, **Lord of the Wings** (Saturn), has five gates and a repeating sequence of horizontal crossings and diagonal dives. The rings are decorative. Chickens that hit Saturn burst into feathers.
- Level 5, **Uranus**, starts with a development-only planet preview. Review the artwork before adding the [golden chicken and lightning bolts](decisions/0002-uranus-pickups.md). Review collection separately before implementing short boosts and tuning a wider course.
- Leave level 6 and the boss mechanics open until we have more playtest feedback.

**Playtest** — watch five people without coaching. Aim for four to clear a gate within a minute and three to voluntarily retry. Record where they lose control. If drifting feels better than orbit planning, try Neon Drifter, a neon time trial with the same gates and scoring.

**Implementation** — use Canvas 2D and a pure TypeScript simulation with fixed steps, capped catch-up and recorded inputs. Test gravity, collisions, gate order, scoring and restart. React owns menus and lifecycle. Pause on blur, clear held inputs and dispose listeners and animation frames on exit.

**Release** — touch and keyboard controls and local best runs are live. Consider a ghost replay. Target 60 fps on named test devices and a restart under one second. Drive cards and lazy routes from shared game metadata, preserving existing URLs. Extract shared game utilities only after a second game needs them.

## Prove the UE5 and MCP workflow

Start a small integration spike once the browser loop is playable. Keep editor automation local and separate from the deployed site.

1. Identify the installed UE5 version, editor project and MCP client. Evaluate bridge compatibility, supported operations and maintenance before choosing a dependency.
2. Use a disposable project under version control. First read the active map and selected actors. Then create a test gate in a scratch level, inspect its transform, undo and verify the original state. Keep arbitrary command execution outside the initial tool set.
3. Rebuild one playable orbit in UE5. Compare against recorded browser inputs and sampled positions within a tolerance. Share level data and tuning values where useful. Keep per-frame physics inside the engine.
4. Publish a short capture and technical write-up alongside the browser game. Decide on distribution after measuring build size, latency and hosting cost. Revisit Gladius as a separate project after this milestone.
