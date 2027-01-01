# Parallel work on Thrust Away!

Read the [assignment index](../destinations/README.md) and [review workflow](review.md). Krystian assigns a single destination ID and review step to each agent. A brief records a design candidate, not approval to build the entire mission.

## Isolation

1. Leave the existing checkout with the Neptune agent. Do not stash, stage, restore, format or build in that checkout. Do not run another Vite server there.
2. After the briefs are committed, use a separate Git worktree and branch per active ID from the same reviewed commit. Create them on demand. For example, from the repository root in PowerShell, with the reviewed commit checked out, run `git worktree add -b game/io ../thrust-io HEAD`. This copies committed files only. Check `git worktree list` first and reuse the assigned worktree. Run `npm.cmd ci` in the new worktree. Use a distinct dev port if a preview is needed.
3. Own only `.agents/destinations/<id>.md` and the matching `src/pages/games/periapsis/destinations/<id>/` subtree. Keep Blender sources outside Git under a unique `midnight-orbit-sources/blender/<id>/` directory. Do not share generated files or output paths across agents.
4. Put only the approved pieces in that subtree. Use `assets/` for web exports, `rendering/` for drawing, `game/` for pure simulation and course data, `tests/` for local tests and `copy/` for proposed English and Polish strings. Use the brief ID, never a level index. No empty placeholders or automatic registration.

## Shared changes

The Neptune agent owns the active prototype and shared game files until handoff. After that, one integration owner at a time handles course types and lists, gravity, forecast and live flight, chicken logic, shared assets and audio, UI, picker, translations, shared tests, leaderboard and storage. Destination agents record needed hooks in their own brief. Do not duplicate the engine or extend shared unions in parallel.

The checkpoint assignment owns only its brief and, once approved, pure progress logic and tests under `src/pages/games/periapsis/game/progress/`. Leave menu, persistence wiring and scoring integration for a separate review. Never infer chapter boundaries from the development picker.

## Handoff

- In the assigned brief record the reviewed base commit, branch, files, preview or test command, expected result, dependencies and remaining questions. Keep the shared index and roadmap untouched.
- Check `git status --short` including untracked files and `git diff --check`. Run the relevant tests and typecheck. Report visual checks separately. Leave commits to Krystian.
- After approval, integrate one destination at a time into development practice. Verify restart, forecast parity, English and Polish, mobile readability and isolation from saves and scores. Campaign promotion requires separate approval. Stop any preview server you started.
