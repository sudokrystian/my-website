---
name: code-review
description: Review portfolio diffs or pull requests for regressions, missing tests and scope. Use when asked for a review or a pre-commit assessment.
---

# Review a portfolio change

Follow the [review workflow](../../rules/review.md). Identify the requested baseline. For a local review, inspect staged, unstaged and untracked files.

Trace changed behavior through its callers. Check production and development paths separately when routing or build flags change. For game lifecycle changes, check exit and re-entry as well as startup.

Run focused checks where practical. Report findings in severity order with file locations, a concrete failure scenario and a way to verify the fix. Separate optional suggestions from defects. If no defects are found, say so and identify untested behavior.

Keep the review read-only unless fixes were requested. The reviewer's assessment does not replace Krystian's approval.
