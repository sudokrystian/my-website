# Keep agent documentation in hidden directories

The project roadmap lives in [ROADMAP.md](../ROADMAP.md). Record durable decisions in numbered Markdown files here, including the reason for the choice and its consequences.

Keep shared workflows in [rules](../rules/) and link them from the skills that use them. Codex discovers skills under `.agents/skills/`. Files in `.agents/rules/` require an explicit reference.

Keep Claude-specific instructions in `.claude/CLAUDE.md` so Claude can discover them without a file at the repository root.
