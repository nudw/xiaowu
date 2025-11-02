# Deployment Guide

This guide covers how to deploy this web application using Vercel and our CI/CD pipeline.

## 🚀 Vercel Deployment Setup

### 1. Connect Repository to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New..." → "Project"
3. Import your Git repository (GitHub, GitLab, or Bitbucket)
4. Vercel will auto-detect the Next.js framework

### 2. Configure Build Settings

Vercel will automatically detect most settings from `vercel.json`:

- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm ci`

### 3. Environment Variables

Add these environment variables in your Vercel project settings:

#### Production Environment
```
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

#### Preview Environment
```
NEXT_PUBLIC_APP_URL=https://your-preview-domain.vercel.app
```

#### Development Environment (local)
Create `.env.local`:
```
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Custom Domain Setup

1. Go to your Vercel project dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Configure DNS records as instructed by Vercel
5. Wait for SSL certificate provisioning

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow

Our CI pipeline (`.github/workflows/ci.yml`) runs on:

- **Push to `main`** branch
- **Pull requests** to `main` branch

#### Pipeline Steps

1. **Checkout repository** - Get the latest code
2. **Setup Node.js** - Use Node.js 18 with npm cache
3. **Install dependencies** - Run `npm ci` for clean install
4. **Run linter** - Check code style with ESLint
5. **Type check** - Verify TypeScript types
6. **Build application** - Create production build

#### Status Badges

Add these badges to your README:

```markdown
[![CI](https://github.com/your-username/web-app/workflows/CI/badge.svg)](https://github.com/your-username/web-app/actions)
[![Deployed with Vercel](https://img.shields.io/badge/Deployed%20with-Vercel-blue)](https://vercel.com)
```

## 🧪 Pre-deployment Testing

### Local Testing

Before pushing changes, test locally:

```bash
# Clean install dependencies
npm ci

# Run the same checks as CI
npm run lint
npm run type-check
npm run build

# Test production build locally
npm start
```

### Dry Run Deployment

Test the Vercel build process locally:

```bash
# Install Vercel CLI
npm i -g vercel

# Link to Vercel project
vercel link

# Test build (no deployment)
vercel build
```

## 📊 Monitoring and Analytics

### Vercel Analytics

1. Go to your Vercel project dashboard
2. Click "Analytics" tab
3. Enable Web Vitals and Analytics
4. Add the analytics script to your app if needed

### Build Logs

- **GitHub Actions**: Check the "Actions" tab in your GitHub repository
- **Vercel**: Check the "Deployments" tab in your Vercel project

## 🔧 Troubleshooting

### Common Issues

#### Build Failures

1. **Check CI logs** in GitHub Actions
2. **Verify dependencies** are up to date
3. **Check TypeScript errors** in type check
4. **Review ESLint errors** in linting step

#### Vercel Deployment Issues

1. **Check Vercel build logs** in the deployment details
2. **Verify environment variables** are set correctly
3. **Ensure Node.js version** matches (v18)
4. **Check Contentlayer configuration** for content files

#### Performance Issues

1. **Enable Vercel Analytics** to identify bottlenecks
2. **Check bundle size** with `npm run build`
3. **Optimize images** and static assets
4. **Review Core Web Vitals** in Vercel dashboard

### Getting Help

- **Vercel Documentation**: [vercel.com/docs](https://vercel.com/docs)
- **Next.js Documentation**: [nextjs.org/docs](https://nextjs.org/docs)
- **GitHub Actions Documentation**: [docs.github.com/actions](https://docs.github.com/actions)

## 🔄 Deployment Workflow

### Development Workflow

1. **Create feature branch**: `git checkout -b feature/new-feature`
2. **Make changes** and test locally
3. **Commit changes**: `git commit -m "Add new feature"`
4. **Push branch**: `git push origin feature/new-feature`
5. **Open Pull Request**
6. **CI runs automatically** on PR
7. **Preview deployment** created by Vercel
8. **Review and merge** to `main`
9. **Production deployment** triggered automatically

### Rollback Procedure

If a production deployment causes issues:

1. **Go to Vercel dashboard** → "Deployments"
2. **Find the last stable deployment**
3. **Click "..." menu** → "Promote to Production"
4. **Monitor the rollback** process

### Emergency Fixes

For critical issues requiring immediate fixes:

1. **Create hotfix branch** from `main`
2. **Apply minimal fix**
3. **Push and merge** quickly
4. **Monitor production deployment**

## 📋 Deployment Checklist

### Before Deploying to Production

- [ ] All CI checks passing
- [ ] Manual testing completed
- [ ] Environment variables configured
- [ ] Contentlayer content verified
- [ ] Performance metrics acceptable
- [ ] Security review completed (if needed)

### After Deployment

- [ ] Verify site loads correctly
- [ ] Check all functionality works
- [ ] Monitor error rates
- [ ] Review performance metrics
- [ ] Test custom domains
- [ ] Verify SSL certificates

## 🔐 Security Considerations

### Environment Variables

- Never commit sensitive data to git
- Use Vercel's encrypted environment variables
- Rotate keys and tokens regularly
- Use different values for preview/production

### Content Security

- Contentlayer processes MDX files safely
- Validate user-generated content
- Use CSP headers if needed
- Regular security audits

## 📈 Performance Optimization

### Build Optimization

- Enable Next.js Image Optimization
- Use dynamic imports for code splitting
- Optimize Contentlayer content processing
- Minimize bundle size

### Vercel Optimization

- Use Edge Functions for global performance
- Enable Vercel KV for caching if needed
- Configure proper regions
- Monitor Core Web Vitals

This deployment guide ensures your application is deployed reliably and performs optimally in production.