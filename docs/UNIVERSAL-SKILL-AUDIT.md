# Repository audit — 2026-12-11
Baseline: d03c56bb598be770c60b201f94237e5d1a4268a6. The connected GitHub tree was not truncated. Reviewed 13 SKILL.md files and inspected metadata/source signatures of six Python files, three JSON datasets, voice template, README headings, manifests, ignore rules and MIT licence. This is not a line-by-line security audit of all scripts. Container git clone failed due to DNS, so no legacy runtime test was possible.

## Findings and disposition
- Existing Claude paths and cross-skill dependencies prevent standalone portability. New standalone skill with explicit provider discovery and manual fallback.
- Legacy editorial rules and scoring thresholds are hypotheses, not validated performance predictors. Mandatory evidence guard added to legacy instructions.
- ig-human/slop.json includes deletion of U+200D, U+200C and direction markers; these can carry language/emoji semantics. New instructions disable automatic use of legacy mutation until separately Unicode-tested. Legacy utilities preserved for compatibility; direct CLI invocation is not remediated.
- Legacy examples can invite unsupported metrics, broad platform claims and outreach follow-ups; add mandatory guardrails and current account-specific checks.
- Source attribution: original MIT licence copyright Jake Schincariol, retained.
- Main reported unprotected; preserve main, propose protection separately. No production credential, posting, deployment, paid generation or database operation.
- New preflight has 30 synthetic scenarios evaluated in JS during creation; native Node execution, legacy Python tests, independent security review and cross-runtime behaviour evals pending. Not production-ready.
