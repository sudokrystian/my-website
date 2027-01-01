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
- [x] Configure gravity per course. Record the original 1× flights in the baseline table below.
- [x] Tune Mars to 1.10× gravity and 0.97× circular insertion speed. Keep the Moon at 1×.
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

### Jupiter — First Contact

Make Jupiter feel powerful while giving players room to recover. Review each step separately.

- [x] Start with 1.50× lunar gravity and 0.96× local circular speed. Keep the existing gates, chicken paths, thrust and controls. Coasting clears two gates. Braking for 16 ticks at tick 132 clears all four in 640 ticks (5.33 s).
- [ ] Playtest 0.85× circular speed with the same 1.50× gravity and gates. Coasting clears only gate 1 and passes about 54 units above the surface. Compare keyboard and touch before trying atmospheric drag or moving any gates.
- [ ] Try a dive, slingshot and escape with gate radius 34. Coast through gate 1 at 2 o’clock (201, −140), brake for gate 2 at 10:30 (−116, −116), accelerate through gate 3 at 8:20 (−148, 54), then thrust to reach gate 4 at 5 o’clock (130, 225). Aim for only gate 1 to clear without input.
- [x] Warn about Jupiter’s gravity and atmospheric drag above the next-level button on the Mars victory banner. Explain how to thrust out of a decaying orbit without an extra pop-up.
- [x] Pull the upper and lower chickens into Jupiter near 12 and 7 o’clock. Both enter from offscreen and remain lethal until impact. End the sequence after the second crash and replay it on restart.
- [ ] Check the difficulty against Mars and Saturn on desktop and mobile.

- Experiment with atmospheric drag separately after tuning gravity and launch speed. Apply drag opposite the ship's motion only in a thin layer near Jupiter, increasing with density and speed squared. Let players use a shallow pass to brake, with a warning and plasma glow for deeper dives. Include drag in the trajectory preview and test recovery on touch and keyboard. Keep the Moon and Mars drag-free.

### Saturn — Lord of the Wings

Reward precise steering and timing. A stable orbit lets players recover from a missed gate, but the flock keeps returning.

- [x] Start with 1.25× lunar gravity, 1.00× local circular speed and no drag. Keep all five gates and the existing chicken paths. Coasting clears the first two gates. The updated test flight clears all five in 869 ticks (7.24 s).
- [x] Lower insertion speed to 0.94×. Coasting meets the crossing chicken at 3.25 s.
- [x] Line up gate 3 with the Cassini Division, climb out through gate 4 and finish beyond the opposite ring tip. The test flight clears all five gates in 9.22 s.
- [x] Brief players on Jupiter's victory banner about weaker gravity, harmless rings and lethal chickens.
- [ ] Keep the existing horizontal crossings and diagonal dives. Gather feedback from more players on keyboard and touch before reconsidering the difficulty.

### Uranus — GMO Chickens

The Blender preview is approved. Keep the rings harmless. Review each step before starting the next.

1. Keep the eight gates, 1.22× gravity and 0.96× circular insertion speed. The unboosted course feels smooth. Add difficulty through dodging projectiles ahead of the alien boss fight.
2. Keep Captain Spitfire's Blender flight, puff and recovery on Uranus. Fly right to left, alternating above and below the planet with a three-second gap. Fire once per pass after 1.5 seconds of warning.
3. Playtest the shots at 3.9 s and 14.9 s. Spitfire commits 0.6 s before release, aiming partway along the predicted coasting orbit. Reduce the lead at close range. The warning squawk precedes a wet “PTOOOEY” at release. The shot travels straight and splashes on planetary impact. Check late dodges on touch and keyboard. Consider friendly fire with feathers and slime.
4. Saturn's victory banner hints at the chickens' failed experiments in English and Polish. Save the reveal for the flight. A hit ends the flight with the llama saliva message.
5. If playtests warrant an emergency dodge, introduce General Nugget with gold plumage, a reflective visor and a distinctive squawk. Try a diagonal pass at 5–9 s with three single-use lightning bolts. Touching the bird remains lethal. Review pickup feedback before adding thrust.
6. Try one optional charge for dodging or recovering a missed gate. Space or a dedicated touch button fires a 0.10 s burst at 2× thrust along the ship's heading, with blue-white exhaust, a short trail and a sound cue. Revisit the orbital chicken and more demanding booster maneuvers on Neptune.

All eight gates have radius 34. Brake into the inner pass, climb to the high gate and correct onto the wider second orbit.

| Gate | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Center | 196, −141 | −141, 15 | 26, 151 | 65, −289 | −209, −145 | −160, 171 | 145, 230 | 279, −80 |
| Time (s) | 0.78 | 3.85 | 4.85 | 9.48 | 11.80 | 13.76 | 15.61 | 18.34 |

The reference flight uses three 0.20 s burns and peaks at 315.6 units from the center, inside the 320-unit warning boundary. Coasting clears only gate 1. Skipping the last burn leaves the ship at four gates after 25 seconds. Shortening the climb and correction to 23 and 21 ticks gives a 17.73 s finish. Recheck the 18-second target once the chickens and booster are in play.

### Neptune — orbital patrol

Bring back the tested clockwise patrol here to raise the difficulty. Start at 235° on an ellipse with radii 294 and 277, one lap every 16 seconds. Turn the bird along the tangent, repeat the path on restart and use the same positions for live hits and the flight forecast. Playtest the returning threat before combining it with projectiles.

**Campaign idea for review** — six Solar System levels followed by a final boss in open space beyond the Solar System.

See [space Easter eggs and the Golden Record conspiracy](easter-eggs.md) for the story reveal and optional sightings by level.

- [x] Introduce the alien invasion and the goal of escaping the Solar System alongside the launch instructions in the **First Flight** briefing.
- Level 3, **First Contact** (Jupiter), has two dives per attempt.
- Level 4, **Lord of the Wings** (Saturn), has five gates and a repeating sequence of horizontal crossings and diagonal dives. The rings are decorative. Chickens that hit Saturn burst into feathers.
- Level 5, **GMO Chickens** (Uranus), closes the ranked campaign. Development picker runs remain unranked. Keep the [golden chicken and lightning bolts](decisions/0002-uranus-pickups.md) optional for future playtesting.
- Save **Project Chickenheimer** as a possible name for the final boss beyond the Solar System.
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
