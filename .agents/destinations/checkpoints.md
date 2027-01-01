# Chapter checkpoints

**First review** — test the unlock rules against a small fixture containing Moon, Mars, Phobos & Deimos and Jupiter. Keep this independent of the live course list and Neptune. See [ownership](../rules/destinations.md).

| Start | May unlock chapters | Full campaign leaderboard |
|---|---|---|
| New run at the Moon | Yes | Eligible on completing the required route in order |
| Continue | Yes | Never |
| Choose chapter, even the Moon | Yes | Never |
| Development picker | No | Never |

Carry the start mode through retries and transitions. Never infer eligibility from the current planet, saved unlocks or number of times recorded. Keep the elapsed time visible for every mode. A previous unlock does not disqualify a fresh run.

**Acceptance checks**

- Clearing Mars alone leaves Jupiter locked while a required Mars moon mission remains. Its final victory unlocks Jupiter before the player leaves the banner. Replaying a chapter never reduces progress.
- Continue loads the first mission of the furthest unlocked chapter. Chapter selection offers previously unlocked starts. Only released chapters appear. A cleared Pluto marks completion without creating another chapter.
- When wiring storage, reuse the existing storage helpers and a separate `periapsis.progress.v1` key. Test reload, invalid IDs, malformed JSON, blocked storage and language changes. Unlocks survive score changes and remain independent of top-three retention.
- The current score writer records partial runs. At integration, test that the expanded campaign writes a ranked result only at the finale and never splices saved times into a new run. Keep legacy scores separate when the route changes. Check that practice and chapter starts leave the leaderboard untouched.
