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

## Code Style

- Keep code clean and commented where necessary.
- Follow the existing project structure.
- Use meaningful variable and function names.

Thank you for your contribution!
