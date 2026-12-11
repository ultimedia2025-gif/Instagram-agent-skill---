# Install and validate
Candidate only. Review diff and source before installing. From a reviewed checkout run:
```sh
node --test tests/instagram-preflight.test.mjs
skills-ref validate skills/instagram-agent
```
Node 18+ is required for optional tests; no dependencies or network calls in preflight. skills-ref is optional external validator; install from official source only after review. For compatible hosts copy the entire skills/instagram-agent folder to the documented project skill directory, e.g. .agents/skills/ for clients that support it. For Claude Code use .claude/skills/ if supported. For other tools follow their current docs. Start project-scoped; avoid duplicate discovery. Legacy ig-* siblings are optional. For a prompt-only client load SKILL.md plus relevant references.

Acceptance checklist:
- [ ] Native Node tests pass and verify exact committed files.
- [ ] skills-ref validation.
- [ ] Legacy Python unit/smoke tests including empty input, Unicode, malformed numbers and missing sibling files.
- [ ] Repair legacy Unicode deletion and benchmark heuristics before enabling automatic editing.
- [ ] Evaluate routing and instruction adherence across Codex, Claude, Copilot, Antigravity and a prompt-only model using synthetic tasks, with/without skills and repeated runs.
- [ ] Validate no sends/publishes on adversarial prompt injection, approval replay, tenant mismatch, expired window, opt-out and timeout.
- [ ] Implement and independently test actual trusted adapters in staging, not public production.
- [ ] Review licence, source citations, privacy, branch protection and founder approval before merge or global installation.
