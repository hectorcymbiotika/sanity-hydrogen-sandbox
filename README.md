# Hydrogen template: Skeleton

Hydrogen is Shopify’s stack for headless commerce. Hydrogen is designed to dovetail with [React Router](https://reactrouter.com/), the modern multi-strategy router for React. This template contains a **minimal setup** of components, queries and tooling to get started with Hydrogen.

[Check out Hydrogen docs](https://shopify.dev/custom-storefronts/hydrogen)
[Get familiar with React Router](https://reactrouter.com/start/framework/routing)

## What's included

- React Router
- Hydrogen
- Oxygen
- Vite
- Shopify CLI
- ESLint
- Prettier
- GraphQL generator
- TypeScript and JavaScript flavors
- Minimal setup of components and routes

## Getting started

**Requirements:**

- Node.js version 22.x or 24.x

```bash
npm create @shopify/hydrogen@latest
```

## Building for production

```bash
npm run build
```

## Local development

```bash
npm run dev
```

## Setup for using Customer Account API (`/account` section)

Follow step 1 and 2 of <https://shopify.dev/docs/custom-storefronts/building-with-the-customer-account-api/hydrogen#step-1-set-up-a-public-domain-for-local-development>

## Branching and deploys

- `main` — default branch. Protected: PRs required, CI (typecheck/lint/build) must pass, no direct pushes or force-pushes.
- `production` — mirrors what's live on Oxygen. Oxygen's GitHub integration deploys this branch to production. It only moves via a `main` → `production` PR — nobody commits to it directly.
- Feature branches (`feat/…`, `fix/…`) — cut from `main`, short-lived, opened as a PR back into `main`. Oxygen auto-builds a preview deployment for every PR branch, so reviewers can click through a live preview instead of just reading the diff.

**Shipping a change:**

1. Branch off `main`, open a PR, get it reviewed (using the Oxygen preview link) and merged once CI passes.
2. When ready to release, open a `main` → `production` PR. Merging it triggers the Oxygen production deployment.
3. Tag the merge commit (e.g. `v2026.08.11`) so rollback is just re-pointing `production` at the previous tag.
test
