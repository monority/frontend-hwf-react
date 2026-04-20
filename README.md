# HumanWorkForce - AI-Powered Recruitment Platform

![Node Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)
![React Version](https://img.shields.io/badge/react-19.2.0-blue)
![License](https://img.shields.io/badge/license-Private-red)
![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-success)

A modern React application for exploring and presenting AI-driven recruitment solutions with a fast, lightweight interface.

## Features

- Multi-language support (English/French) with hreflang tags
- Responsive design with dark mode
- AI-powered chat for recruitment assistance
- SEO optimized with dynamic meta tags, robots.txt, sitemap.xml
- Code splitting for optimal performance
- Security-first approach with CSP, HSTS, and security headers
- Comprehensive monitoring with Sentry and health checks

## Tech Stack

- **Frontend**: React 19, Vite 7, React Router 7, i18next, Lenis, Motion, React Helmet Async
- **Security**: CSP, HSTS, security headers, Sentry monitoring
- **Performance**: Lazy loading, code splitting, optimized bundles, Lighthouse CI
- **Testing**: Vitest, Playwright (E2E), security tests
- **CI/CD**: GitHub Actions with security scans, automated testing, Vercel deployment

## Setup

### Prerequisites

- Node.js >= 20.0.0
- npm >= 10

### Frontend

```bash
npm install
npm run dev          # Development server on http://localhost:5173
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Lint code with ESLint
npm run format       # Format code with Prettier
npm run type-check   # TypeScript type checking
```

### Testing

```bash
npm run test                 # Run unit tests
npm run test:coverage        # Run tests with coverage
npm run test:ui              # Run tests with UI
npm run test:e2e             # Run E2E tests with Playwright
npm run test:e2e:ui          # Run E2E tests with UI
npm run test:security        # Run security tests
```

### Security & Monitoring

```bash
npm run security:audit       # Run npm audit
npm run security:scan        # Run Trivy security scan
npm run monitor:health       # Run health checks
```

### Analysis

```bash
npm run analyze              # Analyze bundle size
```

### CI/CD

```bash
npm run ci:full              # Run full CI pipeline locally
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_OPENAI_API_KEY=sk-...              # OpenAI API key (optional)
VITE_USE_MOCK_AI=true                   # Use mocked AI responses
SENTRY_DSN=https://...                   # Sentry DSN for error tracking
```

**Security Note**: The OpenAI API key is currently configured client-side for development. For production, implement a backend proxy to avoid exposing the key.

## Security

### Security Headers

The application implements comprehensive security headers:

- **Content-Security-Policy**: Restricts sources for scripts, styles, images
- **Strict-Transport-Security**: Enforces HTTPS (max-age 31536000)
- **X-Content-Type-Options**: Prevents MIME sniffing
- **X-Frame-Options**: Prevents clickjacking
- **Referrer-Policy**: Controls referrer information
- **Permissions-Policy**: Restricts browser features

### Security Practices

- Regular dependency audits with npm audit
- Automated vulnerability scanning with Trivy
- OWASP Dependency Check in CI/CD
- Sentry error tracking with sensitive data filtering
- Security.txt disclosure policy at `/.well-known/security.txt`

### Monitoring

- **Sentry**: Error tracking and performance monitoring
  - Browser tracing and replay
  - Sensitive data filtering
  - Custom error filtering
- **Health Checks**: Automated monitoring of critical endpoints
  - Frontend availability
  - SEO files (robots.txt, sitemap.xml)
  - Security files (security.txt)

## SEO

### SEO Features

- **Meta Tags**: Complete Open Graph and Twitter Card support
- **Structured Data**: Schema.org markup for WebSite and Organization
- **Hreflang**: Multi-language support with proper hreflang tags
- **Sitemap**: Dynamic sitemap.xml with all pages
- **Robots.txt**: Configured for proper crawling
- **Canonical URLs**: Prevents duplicate content issues

### Performance

- **Lighthouse CI**: Automated performance testing
  - Performance score target: 90%
  - Accessibility score target: 95%
  - Best Practices score target: 95%
  - SEO score target: 95%
- **Core Web Vitals**: FCP < 2s, LCP < 2.5s, CLS < 0.1
- **Code Splitting**: Optimized bundle loading
- **Asset Caching**: Long-term caching for static assets

## Project Structure

```
src/
├── assets/                    # Global styles and assets
│   ├── components/            # Shared components
│   ├── pages/                 # Page-specific assets
│   ├── _reset.css            # CSS reset
│   └── main.css              # Main styles
├── cfg/                       # App configuration
│   ├── openai.js             # OpenAI API configuration
│   └── useLenis.jsx          # Lenis smooth scroll hook
├── components/                # React components
│   ├── ErrorBoundary.jsx     # Error boundary component
│   └── ErrorBoundary.css     # Error boundary styles
├── data/                      # Data and auth modules
│   └── auth/                 # Authentication logic
├── display/                   # Display components
│   ├── components/
│   │   ├── ui/              # UI components
│   │   │   ├── display/     # Layout components
│   │   │   └── element/     # Visual elements
│   │   └── utils/          # Utility components
│   │       └── base/        # Base primitives
│   └── pages/               # Application pages
├── locales/                   # i18n translations
│   ├── en/                  # English translations
│   └── fr/                  # French translations
├── App.jsx                    # Main App component
├── Main.jsx                   # Application entry point
├── Root.jsx                   # Root component with providers
└── i18n.jsx                   # i18next configuration

scripts/                       # Utility scripts
└── health-check.js           # Health check monitoring

public/                        # Static assets
├── .well-known/
│   └── security.txt          # Security disclosure policy
├── robots.txt                 # SEO robots configuration
├── sitemap.xml               # SEO sitemap
├── favicon.ico               # Favicon
├── site.webmanifest          # PWA manifest
└── ...                       # Other static assets
```

## Current Components

### Base Primitives (`src/display/components/utils/base/`)

- Button
- Form
- Image
- Input
- Option
- Search
- Select

### UI Components (`src/display/components/ui/`)

- Header
- Footer
- LanguageSwitcher
- DisplayMode
- Card

## Architecture

The project is organized in layers:

1. **Base primitives**: Common UI behavior and styling
2. **Display components**: Compose primitives into complete interface pieces
3. **Page-level components**: Real layout integration examples

This layered approach validates styling, accessibility, translations, and composition before extracting formal packages.

## Internationalization

Language support via i18next with English and French:

- `src/locales/en/common.json`
- `src/locales/fr/common.json`

The `LanguageSwitcher` component:
- Updates active language
- Persists selection in local storage
- Supports hreflang for SEO

## Deployment

### Vercel

The project is configured for Vercel deployment:

- Automatic deployments on push to main
- Preview deployments for pull requests
- Security headers configured in vercel.json
- SPA routing with rewrites to index.html

### Environment Variables (Vercel)

Set these in Vercel project settings:

- `VITE_OPENAI_API_KEY`
- `VITE_USE_MOCK_AI`
- `SENTRY_DSN`

## CI/CD Pipeline

GitHub Actions workflow includes:

1. **Security Scan**: Trivy, npm audit, OWASP Dependency Check
2. **Lint & Format**: ESLint, TypeScript, Prettier
3. **Testing**: Unit tests, security tests, E2E tests
4. **Build**: Production build with bundle analysis
5. **Deployment**: Vercel preview/production
6. **Monitoring**: Health checks, Lighthouse CI

## Current Status

This repository is a component development environment and UI playground. It serves as:

- A component development environment
- A UI playground for testing composition
- A starting point for a future design system or internal component library

## Recommended Next Steps

To evolve into a production-ready library:

1. **Export Surface**: Create barrel files for consistent imports
2. **Standardization**: Unify component APIs, naming, and styling
3. **Documentation**: Add examples via Storybook or markdown
4. **Testing**: Increase test coverage for critical behaviors
5. **Decision**: Choose between app playground or distributable package
6. **Backend**: Implement backend proxy for OpenAI API (optional)

## License

Private project - HumanWorkForce
