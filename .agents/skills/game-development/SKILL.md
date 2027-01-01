---
name: game-development
description: Implement or tune an approved browser game mechanic, control or rendering change in this portfolio. Use for gameplay work, excluding general site maintenance and Unreal Editor setup.
---

# Develop a browser game

Follow the [review workflow](../../rules/review.md). Consult the [game roadmap](../../GAME-ROADMAP.md) for design context. A planned feature still needs approval before work begins.

For Thrust Away! destinations, check the [assignment index](../../destinations/README.md) and [ownership rules](../../rules/destinations.md) before editing. Work only on the assigned slice.

Inspect the relevant game under `src/pages/games/`. Work on one observable behavior at a time. For a new physics simulation, keep the update step independent of React and rendering so fixed inputs can be tested with Vitest.

Test the changed behavior and its edge cases. For timing or input changes, check frame-rate variation, lost focus, restart and route exit. Confirm re-entry does not duplicate listeners or animation loops.

Give Krystian the route, controls and expected result for a short playtest. Distinguish automated results from gameplay observations.
