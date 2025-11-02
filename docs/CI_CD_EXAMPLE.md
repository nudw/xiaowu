# CI/CD Example Configuration

This document provides example CI/CD configurations for various platforms.

## GitHub Actions

Create `.github/workflows/test.yml`:

```yaml
name: Test and Build

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test

      - name: Check types
        run: npx tsc --noEmit

      - name: Lint
        run: npm run lint

      - name: Build
        run: npm run build

      - name: Upload coverage
        uses: codecov/codecov-action@v3
        if: always()
```

## Vercel

Automatic deployment with `vercel.json`:

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "outputDirectory": ".next"
}
```

## Netlify

Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

## GitLab CI

Create `.gitlab-ci.yml`:

```yaml
image: node:18

stages:
  - test
  - build
  - deploy

cache:
  paths:
    - node_modules/

test:
  stage: test
  script:
    - npm ci
    - npm test
    - npm run lint
    - npx tsc --noEmit

build:
  stage: build
  script:
    - npm ci
    - npm run build
  artifacts:
    paths:
      - .next/
    expire_in: 1 week

deploy:
  stage: deploy
  script:
    - npm run deploy
  only:
    - main
```

## Docker

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

## Pre-commit Hooks

Install Husky for git hooks:

```bash
npm install -D husky lint-staged
npx husky install
```

Create `.husky/pre-commit`:

```bash
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

npx lint-staged
```

Update `package.json`:

```json
{
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.{json,md,mdx}": [
      "prettier --write"
    ]
  }
}
```

## Environment Variables

### Development

Create `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Production

Set in your hosting platform:

- Vercel: Project Settings → Environment Variables
- Netlify: Site Settings → Build & Deploy → Environment
- GitHub Actions: Repository Settings → Secrets

Required variables:

```bash
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

Optional (for Algolia):

```bash
NEXT_PUBLIC_ALGOLIA_APP_ID=your_app_id
NEXT_PUBLIC_ALGOLIA_API_KEY=your_search_key
NEXT_PUBLIC_ALGOLIA_INDEX_NAME=blog_posts
```

## Deployment Strategies

### 1. Preview Deployments

Deploy every PR to a preview URL:

```yaml
# GitHub Actions
on:
  pull_request:
    branches: [main]

jobs:
  deploy-preview:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Vercel
        run: vercel --token=${{ secrets.VERCEL_TOKEN }}
```

### 2. Staging Environment

Deploy `develop` branch to staging:

```yaml
on:
  push:
    branches: [develop]

jobs:
  deploy-staging:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy
        run: npm run deploy:staging
```

### 3. Production Deployment

Deploy `main` branch to production:

```yaml
on:
  push:
    branches: [main]

jobs:
  deploy-production:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy
        run: npm run deploy:production
```

## Monitoring

### Lighthouse CI

Add Lighthouse checks:

```yaml
- name: Run Lighthouse
  uses: treosh/lighthouse-ci-action@v9
  with:
    urls: |
      https://staging.yourdomain.com
      https://staging.yourdomain.com/posts/welcome
    uploadArtifacts: true
    temporaryPublicStorage: true
```

### Bundle Size

Check bundle size changes:

```yaml
- name: Analyze bundle
  run: |
    npm run build
    npx @next/bundle-analyzer
```

## Quality Gates

Enforce quality standards:

```yaml
- name: Check coverage
  run: |
    npm test -- --coverage
    npm run check:coverage
    
- name: Check bundle size
  run: npm run check:bundle-size

- name: Lighthouse Score
  run: |
    npm run lighthouse
    # Fail if performance < 90
```

## Caching Strategies

### NPM Cache

```yaml
- uses: actions/cache@v3
  with:
    path: ~/.npm
    key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}
    restore-keys: |
      ${{ runner.os }}-node-
```

### Next.js Cache

```yaml
- uses: actions/cache@v3
  with:
    path: |
      ~/.npm
      ${{ github.workspace }}/.next/cache
    key: ${{ runner.os }}-nextjs-${{ hashFiles('**/package-lock.json') }}
```

## Security Scanning

### Dependency Audit

```yaml
- name: Audit dependencies
  run: npm audit --audit-level=moderate
```

### SAST Scanning

```yaml
- name: Run CodeQL
  uses: github/codeql-action/init@v2
  with:
    languages: javascript, typescript
```

## Notifications

### Slack Notification

```yaml
- name: Slack notification
  uses: 8398a7/action-slack@v3
  with:
    status: ${{ job.status }}
    text: 'Deployment completed'
    webhook_url: ${{ secrets.SLACK_WEBHOOK }}
  if: always()
```

## Best Practices

1. **Fast Feedback**: Run tests before build
2. **Fail Fast**: Stop on first error
3. **Cache Dependencies**: Speed up builds
4. **Parallel Jobs**: Run tests in parallel
5. **Preview Deployments**: Test before merging
6. **Automatic Rollbacks**: Revert on failure
7. **Monitoring**: Track deployment metrics
8. **Security Scans**: Regular vulnerability checks
9. **Quality Gates**: Enforce standards
10. **Documentation**: Keep CI config documented

## Troubleshooting

### Build Failures

```bash
# Clear cache
rm -rf node_modules .next
npm ci
npm run build

# Check logs
npm run build --verbose

# Verify environment
node --version
npm --version
```

### Test Failures

```bash
# Run tests locally
npm test

# Run specific test
npm test -- search-index

# Debug mode
npm test -- --reporter=verbose
```

### Deployment Failures

```bash
# Verify build output
ls -la .next/

# Check environment variables
echo $NEXT_PUBLIC_SITE_URL

# Test production build locally
npm run build
npm start
```

## Resources

- [GitHub Actions Docs](https://docs.github.com/en/actions)
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com/)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
