# Game development roadmap

Use the first browser game to find a mechanic worth exploring in Unreal. Track the [Midnight Orbit website refresh](ROADMAP.md) separately.

## Thrust Away!

**Official game version 0.1.0 — Alpha** (internal name Periapsis). The core game works end to end. A complete run takes players from the Moon through Mars, Jupiter, Saturn and Uranus to Neptune, then into the ending cinematic and results. Orbital flight, gate navigation, hazards, desktop and touch controls, English and Polish, replay and personal bests are established. There is no final boss in this version. Preserve this playable route and its difficulty curve as the baseline for expansions.

**Next expansion — [Pluto final boss](destinations/pluto.md).** After Neptune, an animated encounter with a giant chicken laying an enormous egg on Pluto leads into a fixed-screen arcade battle. The ship moves left and right along the bottom and fires upward. The egg hatches and the chick joins its parent against the player.

**Moon missions — design exploration.** Give each moon a distinct mechanic, such as fighting two competing gravity fields. Whether these missions are optional or required remains undecided. Keep that choice open in progression and scoring.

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

### Neptune — Fowl Weather / Pogoda pod kurczakiem

Playtest each step separately. Aim for 35–50 seconds with several altitude changes over roughly three orbits. Keep gate radius 34 for touch controls.

1. Neptune closes the six-level ranked campaign. Use 1.32× gravity, 0.93× insertion speed and no drag. Gates 1–2 establish the orbit, 3–5 cross the patrol, 6–8 dive toward the Great Dark Spot and 9–10 climb out.
2. Captain Spitfire starts at 235° and patrols clockwise, diving twice per 20-second lap between radii 190 and 350. Face along the tangent, reset on restart and share the lethal path with the forecast.
3. Try one shot every six seconds with a 1.5-second cheek puff and comic recoil. Aim at release, keep shots straight and let Neptune block them.
4. Add a localized tangential wind above the Great Dark Spot. Show its direction with icy streaks. Let it boost or resist the ship without direct damage and include it in the flight forecast.
5. Send one Private Panic across the outer orbit, then let a second one spin into Neptune in the storm with feathers and a dramatic squawk.
6. Balance on desktop and mobile. Only revisit General Nugget's optional boost if the storm or escape needs it. Otherwise save it for the boss.
7. Voyager 2 crosses the outer orbit with a Golden Record glint, radio static and a suspicious squawk. The forecast warns about collisions with the probe.
8. Uranus's victory banner teases Voyager 2's transmission in both languages. Offer the escape cinematic after Neptune until the boss is ready.

### Extended campaign — one way to Pluto

Use the [destination assignments](destinations/README.md) to pick an independent task and the [parallel development workflow](rules/destinations.md) to hand it off. Keep the active Neptune prototype separate.

**Thrust Away!** is the prequel to **Space Chicken Invasion**. Keep flying outward from the Moon. Each planet opens a chapter that can include moon missions. The final boss fight takes place at Pluto. End there with a teaser for the sequel. There is no return leg to Earth.

Keep the current courses as the starting point for each chapter. Prototype the moon missions individually after Neptune. The lineup below is a design shortlist, with the order and difficulty within each chapter open to playtesting.

| Chapter | Moon missions to prototype | More ideas for later |
|---|---|---|
| Moon | Keep First Flight as the opening tutorial. | |
| Mars | **Phobos & Deimos · Double Trouble** — introduce two gravity sources. Pass between the moons and transfer from one orbit to the other. Let a chicken escape one moon only to get caught by the other. | Start with fixed positions before testing moving moons. |
| Jupiter | **Io** — glowing vents telegraph eruptions that roast Private Panic. **Europa** — catch jets from glowing ice fractures to reach higher gates. **Ganymede** — auroras signal magnetic pulses. Try General Nugget’s lightning bolts here if the boost is still unused. | A mysterious shadow beneath Europa’s ice. A crater field on Callisto. |
| Saturn | **Titan** — enter and escape dense atmospheric drag through methane storms and parachuting chickens. **Enceladus** — chain south-pole geysers for altitude, dodging frozen chickens. **Janus & Epimetheus** — time a transfer as the moons exchange inner and outer orbits. | Mimas’s crater as a cannon, Iapetus’s contrasting hemispheres for a light-and-dark challenge. |
| Uranus | **Miranda** — dive into a canyon and climb past cliffs using terrain collisions that match the silhouette. **Cordelia & Ophelia** — navigate a corridor between moving debris belts shaped by the shepherd moons. | Keep ordinary decorative rings harmless and make dangerous debris visually distinct. |
| Neptune | **Triton** — launch clockwise with reversed gate order, opposing traffic and nitrogen geysers. Keep controls familiar. **Naiad & Thalassa** — weave through a repeating two-above, two-below pattern. | Nereid for extreme elliptical slingshots. Hide a Konami Code nod in the moon dance. |
| Pluto | **Final boss** — try Project Chickenheimer as the working name. Reveal the Golden Record connection and end the game after the battle. | Cut to the **Space Chicken Invasion** teaser before the credits. |

Use the same forces, moving bodies and terrain in the flight forecast and live simulation. Replay fixed inputs after restart and check readability on a phone. Keep the current campaign playable while testing each new mechanic separately.

### Chapter checkpoints — planned before the moon expansion

- [ ] Unlock the next chapter on the last required mission’s victory, before leaving the results screen. If the Mars moons are optional, clearing Mars unlocks Jupiter. If required, clearing the last required moon unlocks Jupiter. Closing the tab before launch must preserve that unlock.
- [ ] Offer **Continue** at the furthest unlocked chapter, **Choose chapter** for any earlier unlocked start and **New run** from the Moon. Show the destination in English or Polish. Restart each chapter at its first mission. Starting over or replaying Mars must never revoke Jupiter.
- [ ] Store unlocked chapter IDs (for example `moon`, `mars`, `jupiter`) and Pluto completion under `periapsis.progress.v1` using the existing `readSetting` and `writeSetting` helpers. Keep unlocks independent of level numbers, translations and the top three scores. Validate on load, ignore unknown IDs and keep playing in memory if storage is unavailable. Saves are local to the browser profile and clearing site data removes them.
- [ ] **Approved leaderboard rule** — reserve the leaderboard for full campaign runs. Start fresh at the Moon and follow the entire required route. Continue and chapter selection can unlock subsequent chapters and show elapsed time but never submit scores. Developer launches never affect saves or rankings. See the [checkpoint handoff](destinations/checkpoints.md).
- [ ] Test the Mars → Jupiter boundary, reload before and after launch, earlier chapter replay, language switching, missing or corrupt saves, blocked storage, developer isolation and Pluto completion. Finish the campaign design before deciding whether long chapters also need mid-chapter saves.

### Current campaign and playtesting

See [space Easter eggs and the Golden Record conspiracy](easter-eggs.md) for the story reveal and optional sightings by level.

- [x] Introduce the alien invasion and the goal of escaping the Solar System alongside the launch instructions in the **First Flight** briefing.
- Level 3, **First Contact** (Jupiter), has two dives per attempt.
- Level 4, **Lord of the Wings** (Saturn), has five gates and a repeating sequence of horizontal crossings and diagonal dives. The rings are decorative. Chickens that hit Saturn burst into feathers.
- Level 5, **GMO Chickens** (Uranus), leads to level 6, **Fowl Weather** (Neptune). Development picker runs remain unranked. Keep the [golden chicken and lightning bolts](decisions/0002-uranus-pickups.md) optional for future playtesting.
- Review the [Pluto arrival and transition](destinations/pluto.md) before tuning combat.

**Playtest** — watch five people without coaching. Aim for four to clear a gate within a minute and three to voluntarily retry. Record where they lose control. If drifting feels better than orbit planning, try Neon Drifter, a neon time trial with the same gates and scoring.

**Implementation** — use Canvas 2D and a pure TypeScript simulation with fixed steps, capped catch-up and recorded inputs. Test gravity, collisions, gate order, scoring and restart. React owns menus and lifecycle. Pause on blur, clear held inputs and dispose listeners and animation frames on exit.

**Release** — touch and keyboard controls and local best runs are live. Consider a ghost replay. Target 60 fps on named test devices and a restart under one second. Drive cards and lazy routes from shared game metadata, preserving existing URLs. Extract shared game utilities only after a second game needs them.

## Prove the UE5 and MCP workflow

Start a small integration spike once the browser loop is playable. Keep editor automation local and separate from the deployed site.

1. Identify the installed UE5 version, editor project and MCP client. Evaluate bridge compatibility, supported operations and maintenance before choosing a dependency.
2. Use a disposable project under version control. First read the active map and selected actors. Then create a test gate in a scratch level, inspect its transform, undo and verify the original state. Keep arbitrary command execution outside the initial tool set.
3. Rebuild one playable orbit in UE5. Compare against recorded browser inputs and sampled positions within a tolerance. Share level data and tuning values where useful. Keep per-frame physics inside the engine.
4. Publish a short capture and technical write-up alongside the browser game. Decide on distribution after measuring build size, latency and hosting cost. Revisit Gladius as a separate project after this milestone.
