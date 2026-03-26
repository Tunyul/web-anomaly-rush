# Contributing to Web Anomaly Rush

First off, thanks for taking the time to contribute! 🎉

The following is a set of guidelines for contributing to Web Anomaly Rush. These are mostly guidelines, not rules. Use your best judgment, and feel free to propose changes to this document in a pull request.

## Branching Strategy

We follow a Gitflow-inspired workflow:

- **`main`**: Production-ready code. Do not commit directly to `main`.
- **`develop`**: The integration branch for features. All pull requests should target this branch.
- **`feature/<feature-name>`**: Create a new branch from `develop` for each new feature.
  - Example: `feature/user-auth`
- **`bugfix/<bug-name>`**: Create a new branch from `develop` for bug fixes.
  - Example: `bugfix/login-error`
- **`hotfix/<hotfix-name>`**: For critical fixes on `main`.

## Pull Request Process

1.  Fork the repo and create your branch from `develop`.
2.  If you've added code that should be tested, add tests.
3.  Ensure the test suite passes.
4.  Make sure your code lints.
5.  Issue that pull request!

## Commit Messages

We encourage the use of [Conventional Commits](https://www.conventionalcommits.org/):

- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that do not affect the meaning of the code (white-space, formatting, etc)
- `refactor`: A code change that neither fixes a bug nor adds a feature
- `perf`: A code change that improves performance
- `test`: Adding missing tests or correcting existing tests
- `chore`: Changes to the build process or auxiliary tools and libraries such as documentation generation

Example: `feat: add login validation`

Preferred style for this repo:

- Keep each commit focused on one clear outcome.
- Use the title to explain the main intent, not every file touched.
- Prefer task-shaped messages such as:
  - `feat: add grant fallback for manual review`
  - `fix: avoid rollback after register commit`
  - `docs: record t01 validation checkpoint`
  - `test: cover wallet and user lookup endpoints`
  - `chore: release 1.4.0-beta.7`

## Versioning And Release Notes

This repo uses semantic pre-release versions for active beta work.

- Feature or release batches that change visible behavior should update:
  - `package.json`
  - `package-lock.json`
  - `public/js/landing-data.js`
  - `src/config/openapi.js`
  - `CHANGELOG.md`
- Keep the release title and date aligned across versioned files.
- Put the user-facing summary in `CHANGELOG.md`; keep the commit title short.

## Documentation Standard

Documentation is part of delivery, not an afterthought.

- Update docs whenever a task changes scope, flow, assumptions, or validation status.
- Prefer short, decision-oriented docs over long narrative notes.
- Keep timeline evidence in sync:
  - task-level checkpoint docs live in `docs/`
  - macro schedule stays in `docs/global-topup-project-timeline-2026.md`
  - daily execution logs stay in `docs/global-topup-project-timeline-2026.csv`
- When manual testing happens, record:
  - what was tested
  - what passed
  - what is still stub, pending, or not production-ready

## Git Hygiene

- Do not commit generated runtime noise such as ad-hoc local logs unless there is a specific debugging reason.
- Review `git status` before every commit and make sure unrelated files are excluded.
- Prefer one branch per task batch and one release commit per version bump.
- If a change touches code, docs, and timeline together, keep them synchronized in the same batch when practical.

## Commit, Push, and Changelog Workflow

Use this repo workflow for normal delivery batches:

1. Split the work into clear commit groups.
2. Commit each group separately with a short Conventional Commit title.
3. Update `CHANGELOG.md` before the final push when the batch changes visible behavior, workflow, delivery notes, or release evidence.
4. Keep the top of `CHANGELOG.md` short, then use `<details>` / `<summary>` blocks for deeper task breakdowns when a batch covers multiple areas.
5. For multi-file or non-trivial batches, add a short commit body with 2-5 bullets describing the concrete work.
6. Use that commit body as the Git Rakhasa expandable detail payload; this is what drives the `...` toggle in the commit list.
7. Before pushing, review both:
   - `git status`
   - `git log --oneline origin/develop..HEAD`
8. Push only after the branch is in a coherent state:
   - related commits grouped
   - verification finished
   - docs/changelog synchronized
   - working tree clean

Preferred batch shape:

- `feat|fix|refactor|perf|test|docs|chore`: one focused outcome per commit
- final docs update commit if the changelog/rules/checkpoints were refined after the code commits
- add a compact body when the commit needs Git Rakhasa toggle details or when the title alone is not enough

Preferred changelog shape for active work:

- 1-3 short summary bullets under `Unreleased`
- one `<details>` block per major area when the batch needs deeper explanation
- keep internal process updates explicit when they change how future batches should be committed, pushed, or documented

## Definition Of Done

Before pushing work to `develop`, aim to satisfy this checklist:

1. Code change is scoped and readable.
2. Tests were added or updated when behavior changed.
3. `npm test` passes locally.
4. Changelog is updated if the change is user-facing or release-worthy.
5. Timeline/docs are updated if the task affects planning, validation, or delivery tracking.
6. Commit message is clear enough that someone can understand the batch from `git log --oneline`.
7. Branch is ready to push as-is without extra local-only fixes or undocumented work.

## Code Style

- Keep code clean and commented where necessary.
- Follow the existing project structure.
- Use meaningful variable and function names.

Thank you for your contribution!
