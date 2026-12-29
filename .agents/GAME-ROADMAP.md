# Game development roadmap

Game development is paused during the [Midnight Orbit website refresh](ROADMAP.md). Use the first browser game to find a mechanic worth exploring in Unreal.

## Thrust Away!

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

**Playtest** — watch five people without coaching. Aim for four to clear a gate within a minute and three to voluntarily retry. Record where they lose control. If drifting feels better than orbit planning, try Neon Drifter, a neon time trial with the same gates and scoring.

**Implementation** — use Canvas 2D and a pure TypeScript simulation with fixed steps, capped catch-up and recorded inputs. Test gravity, collisions, gate order, scoring and restart. React owns menus and lifecycle. Pause on blur, clear held inputs and dispose listeners and animation frames on exit.

**Release** — touch and keyboard controls and local best runs are live. Consider a ghost replay. Target 60 fps on named test devices and a restart under one second. Drive cards and lazy routes from shared game metadata, preserving existing URLs. Extract shared game utilities only after a second game needs them.

## Prove the UE5 and MCP workflow

Start a small integration spike once the browser loop is playable. Keep editor automation local and separate from the deployed site.

1. Identify the installed UE5 version, editor project and MCP client. Evaluate bridge compatibility, supported operations and maintenance before choosing a dependency.
2. Use a disposable project under version control. First read the active map and selected actors. Then create a test gate in a scratch level, inspect its transform, undo and verify the original state. Keep arbitrary command execution outside the initial tool set.
3. Rebuild one playable orbit in UE5. Compare against recorded browser inputs and sampled positions within a tolerance. Share level data and tuning values where useful. Keep per-frame physics inside the engine.
4. Publish a short capture and technical write-up alongside the browser game. Decide on distribution after measuring build size, latency and hosting cost. Revisit Gladius as a separate project after this milestone.
