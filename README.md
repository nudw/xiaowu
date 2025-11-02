# Web Application

A modern web application built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd web-app
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking
- `./scripts/test-ci.sh` - Run full CI workflow locally

### Local Development Setup

1. **Install dependencies**:
```bash
npm install
```

2. **Start development server**:
```bash
npm run dev
```

3. **Test CI workflow locally**:
```bash
./scripts/test-ci.sh
```

4. **Run individual checks**:
```bash
npm run lint          # Check code style
npm run type-check    # Verify TypeScript types
npm run build         # Build for production
```

### Project Structure

```
├── .github/workflows/     # GitHub Actions workflows
├── content/              # Contentlayer content files
├── pages/                # Next.js pages
├── components/           # React components
├── public/               # Static assets
├── styles/               # Global styles
├── .next/                # Next.js build output
└── vercel.json          # Vercel configuration
```

## 🚀 Deployment

### Vercel Deployment

#### Connecting to Vercel

1. **Install Vercel CLI** (optional):
```bash
npm i -g vercel
```

2. **Connect Repository**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New..." → "Project"
   - Import your Git repository
   - Vercel will auto-detect Next.js settings

3. **Environment Variables**:
   ```
   NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
   ```

#### Preview Deployments

- Every pull request automatically gets a preview deployment
- Preview URLs are posted as comments on PRs
- Deployments are isolated from production

#### Production Deployment

- Merging to `main` branch triggers production deployment
- Production URL: `https://your-domain.vercel.app`
- Custom domains can be configured in Vercel dashboard

#### Local Deployment Testing

Test your build locally before pushing:

```bash
# Install dependencies
npm ci

# Run the same build as Vercel
npm run build

# Test production build locally
npm start
```

### CI/CD Pipeline

This project uses GitHub Actions for continuous integration:

- **Triggers**: Push to `main`, Pull Requests
- **Steps**:
  1. Install dependencies (`npm ci`)
  2. Run linter (`npm run lint`)
  3. Type check (`npm run type-check`)
  4. Build application (`npm run build`)

#### Status Badges

[![CI](https://github.com/your-username/web-app/workflows/CI/badge.svg)](https://github.com/your-username/web-app/actions)
[![Deployed with Vercel](https://img.shields.io/badge/Deployed%20with-Vercel-blue)](https://vercel.com)

## 🧪 Testing

### Running Tests Locally

```bash
# Install dependencies
npm ci

# Run linting
npm run lint

# Run type checking
npm run type-check

# Build project
npm run build
```

### Pre-commit Checks

The CI pipeline runs the same checks as local development. Ensure all pass before pushing:

```bash
npm run lint && npm run type-check && npm run build
```

## 📝 Content Management

This project uses Contentlayer for content management:

- Content files are stored in `/content` directory
- Supports MDX for rich content
- Content is processed at build time
- Type-safe content access

### Adding Content

1. Create `.mdx` files in `/content/pages/`
2. Add frontmatter with required fields
3. Content is automatically available in your components

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Contribution Guidelines

- Follow existing code style and conventions
- Run tests locally before submitting PR
- Update documentation for new features
- Ensure CI passes before merging

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for local development:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Vercel Configuration

The `vercel.json` file contains:
- Build settings
- Environment variables
- Function configurations
- Regional deployment settings

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Contentlayer Documentation](https://contentlayer.dev)
- [Vercel Documentation](https://vercel.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.