# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- SEO optimization with hreflang tags for multilingual support
- Comprehensive security headers in Vercel configuration
- Enhanced Sentry client configuration with advanced filtering
- Automated health checks for frontend, SEO, and security files
- Detailed README with security, SEO, and deployment sections
- CONTRIBUTING.md with contribution guidelines
- CHANGELOG.md for tracking changes

### Changed
- Updated robots.txt domain from humanworkforce.app to humanworkforce.com
- Updated sitemap.xml domain from humanworkforce.app to humanworkforce.com
- Adapted Content Security Policy for frontend-only architecture
- Modified health-check.js to remove backend dependencies
- Enhanced Sentry configuration with additional integrations and filters

### Security
- Added HSTS header with max-age 31536000, includeSubDomains, preload
- Added Strict-Transport-Security in Vercel configuration
- Enhanced CSP with upgrade-insecure-requests directive
- Improved Sentry data filtering for sensitive information
- Added comprehensive security headers in vercel.json

### Fixed
- Corrected tsconfig.node.json configuration

## [0.0.0] - Initial Release

### Added
- Initial project setup with React 19, Vite 7, React Router 7
- Multi-language support (English/French) with i18next
- Responsive design with dark mode
- AI-powered chat interface
- Component architecture with base primitives and UI components
- CI/CD pipeline with GitHub Actions
- Security scanning with Trivy, npm audit, OWASP Dependency Check
- Testing setup with Vitest and Playwright
- Sentry error tracking and monitoring
- Lighthouse CI for performance monitoring
- Code splitting and bundle optimization
- Security.txt disclosure policy
- Basic SEO meta tags and structured data
