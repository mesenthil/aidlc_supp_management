# Evidence

## Sources

- `aidlc/spaces/default/memory/org.md`: framework defaults for all five practice sections. Used as suggestions only.
- `aidlc/spaces/default/memory/project.md`: technology, architecture and scope boundaries.
- `aidlc/spaces/default/memory/phases/inception.md`: inception guardrails.
- `ideation/scope-definition/scope-document.md`: MVP scope. One slice, no skeleton stated, no deadlines.
- `ideation/feasibility/constraint-register.md`: constraints C-01 to C-11, including local VDI only (C-05) and no deployment infrastructure (C-10).
- `git rev-parse --short HEAD` failed: the repository has no commits.

## Inspected

- There is no git history, so no branching, commit or merge convention could be inferred.
- No source code, test config, linter config or CI files were inspected. The project is greenfield.

## Inferred

- Integration branch `main` and trunk-based squash merges: the org default, not observed.
- Test-after with an 80% line-coverage floor: the org default for the `mvp` scope.
- No walking skeleton: the scope document states none.
- Local-only deployment: project rules C-05 and C-10.
- Code style tools are the org's language defaults. No project config exists yet.

## Interview outcome

- Confirmed by the human: work directly on `main`; thin end-to-end slice first; test-after (timing left undefined, default applies); no numeric coverage target; local VDI run only; no formatter or linter; no extra hard rules.

## Resolved (was unresolved before the interview)

- Is `main` really the integration branch, and are squash merges wanted?
- Should a walking skeleton be run? The scope says one slice.
- Is test-after confirmed, or does the team want TDD or BDD? Which test tools should be used (pytest, Angular runner, Karma/Jest, Playwright)?
- Is the 80% coverage floor confirmed? Where is it measured, given there is no CI?
- Is a local run script, or pre-merge hook, wanted instead of CI?
- Are the formatter and linter choices confirmed?
- Does the human have hard constraints to record under Mandated or Forbidden? None have been stated, so both sections hold `None.`.
