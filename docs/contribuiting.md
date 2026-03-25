# Contributing to Zeus Shop

Thank you for taking the time to contribute! This document outlines the standards and workflows we follow to keep the codebase clean, consistent, and professional.

---

## 1. Branch Strategy

We follow a simplified Git Flow with the following branches:

| Branch | Purpose |
|---|---|
| `main` | Production-ready code. Never commit directly. |
| `develop` | Integration branch. All features are merged here first. |
| `feature/*` | New features and requirement changes. |
| `fix/*` | Bug fixes during active development. |
| `hotfix/*` | Critical bug fixes applied directly to production. |

```
main
 └── develop
      ├── feature/user-authentication
      ├── feature/product-catalog
      └── fix/order-status-bug
```

---

## 2. Creating Branches

Always branch off from `develop`, unless it is a hotfix.

```bash
# New feature
git checkout develop
git pull origin develop
git checkout -b feature/short-description

# Bug fix during development
git checkout develop
git checkout -b fix/short-description

# Critical production fix
git checkout main
git pull origin main
git checkout -b hotfix/short-description
```

---

## 3. Commit Convention

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

```
type(scope): short description
```

### Types

| Type | When to use |
|---|---|
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation changes only |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `test` | Adding or updating tests |
| `chore` | Maintenance tasks (deps update, config changes) |
| `perf` | Performance improvements |

### Examples

```bash
feat(auth): add JWT authentication with refresh token
fix(orders): correct stock decrement on order cancellation
docs(contributing): add git flow documentation
chore(deps): upgrade prisma to v6
test(products): add unit tests for product service
refactor(users): extract password hashing to shared utility
```

### Rules

- Use the **imperative mood**: "add feature" not "added feature"
- Keep the subject line under **72 characters**
- Do not end the subject line with a period

---

## 4. Opening a Pull Request

1. Push your branch to the remote repository:

```bash
git push origin feature/short-description
```

2. Open a Pull Request targeting the `develop` branch — **never** target `main` directly.

3. Fill in the PR description with:
   - **What** was done
   - **Why** it was done
   - Any relevant screenshots or notes

4. Wait for review before merging.

### Hotfix flow

Hotfixes target `main` directly and must be merged back into `develop` afterwards to keep branches in sync.

```bash
# After merging hotfix into main
git checkout develop
git merge hotfix/short-description
```

---

## 5. General Rules

- Never force push to `main` or `develop`
- Keep PRs small and focused — one concern per PR
- Delete the branch after merging
- All commits must pass linting before being pushed (enforced by Husky)
