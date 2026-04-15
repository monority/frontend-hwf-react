# HumanWorkForce - AI Recruiter Platform

A modern React application for AI-powered human talent matching with a fast, lightweight interface.

## Features

- Multi-language support (English/French)
- Responsive design with dark mode
- AI recruiter chat for talent matching
- SEO optimized with dynamic meta tags
- Code splitting for optimal performance
- Secure API proxy backend

## Tech Stack

- **Frontend**: React 19, Vite 7, React Router 7, i18next, Lenis, Motion, React Helmet Async
- **Backend**: Node.js, Express.js (proxy for OpenAI API)
- **Security**: No vulnerabilities (audited)
- **Performance**: Lazy loading, code splitting, optimized bundles

## Setup

### Frontend

```bash
npm install
npm run dev          # Development server
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Lint code
```

### Backend (for AI features)

```bash
cd backend
npm install
# Add your OpenAI API key to backend/.env
npm run dev          # Start proxy server on port 3001
```

## Security Features

### ✅ Security Audit Completed (Score: 9.2/10)
All critical vulnerabilities have been addressed. See [SECURITY_AUDIT_REPORT.md](./SECURITY_AUDIT_REPORT.md) for details.

### 🔒 Implemented Security Measures:
- **Content Security Policy (CSP)** - Strict CSP headers prevent XSS attacks
- **Rate Limiting** - 100 requests per IP per 15 minutes to prevent DoS attacks
- **Input Validation** - Whitelist validation with dangerous pattern detection
- **Helmet.js** - Comprehensive security headers (HSTS, X-Frame-Options, etc.)
- **Secure Error Handling** - No sensitive information exposed in error messages
- **CORS Protection** - Strict origin validation with dynamic allowlist
- **Security Logging** - Detailed logging of security events and suspicious activity
- **security.txt** - Standard vulnerability reporting endpoint

### 🛡️ Security Utilities:
- Input sanitization and validation
- Password strength validation
- Secure random token generation
- Security event logging
- Production-safe error messages

## Project Structure

```
src/
	assets/                         global styles and assets
	cfg/                            app configuration, hooks, API utilities
	data/                           data and auth modules
	display/
		components/
			ui/
				display/                  layout components
				element/                  visual elements
			utils/                      utility components
		pages/                        application pages
	locales/                        i18n translations
backend/                         Express.js proxy server
```
	locales/                        translation files
```

## Current Components

### Base Primitives (`src/display/components/utils/base/`):
- Button
- Form
- Image
- Input
- Option
- Search
- Select

### UI Components (`src/display/components/ui/`):
- Header
- Footer
- LanguageSwitcher
- DisplayMode
- Card

### Security Components (`src/display/components/utils/ui/`):
- Alert - Configurable alerts with different severity levels
- LoadingSpinner - Customizable loading indicators
- Button - Enhanced button with security features
- Textarea - Secure text input with validation

### Security Utilities (`src/utils/`):
- `security.js` - Input validation, sanitization, and security helpers
- `classNames.js` - Tailwind CSS class merging utility
- `useErrorHandler.jsx` - Custom hook for secure error handling

## Current Architecture

The project is organized in layers:

- base primitives for common UI behavior
- display components that compose primitives into more complete interface pieces
- page-level examples for checking component integration in a real layout

This is useful early on because it lets you validate styling, accessibility, translations, and composition before extracting a formal package.

## Internationalization

Language support is already wired through i18next with English and French locales:

- `src/locales/en/common.json`
- `src/locales/fr/common.json`

The `LanguageSwitcher` component updates the active language and persists the selection in local storage.

## Current Status

This repository is not yet a published component package. Right now it is best understood as:

- a component development environment
- a UI playground for testing composition
- a starting point for a future design system or internal component library

## Recommended Next Steps

### Phase 1 - Security & Testing (Completed ✅)
- ✅ Security audit and vulnerability fixes
- ✅ Security utilities implementation
- ✅ Security components (Alert, LoadingSpinner)
- ✅ Security testing suite

### Phase 2 - Component Library (In Progress)
1. Create a clear export surface with barrel files so components can be imported consistently.
2. Standardize component APIs, naming, and styling conventions across base and UI layers.
3. Add documentation examples for each component, either in markdown pages or a tool like Storybook.
4. Add tests for rendering, interaction, and accessibility-critical behavior.
5. Decide whether this repo will remain an app playground or become a distributable package.

### Phase 3 - Advanced Features
- Implement comprehensive test coverage
- Add Storybook for component documentation
- Set up CI/CD with security scanning
- Add performance monitoring
- Implement advanced security features (2FA, audit logs)

## Notes

The existing home page and routing setup can continue to serve as a showcase area while the component library matures. That is a practical setup during early development because it keeps implementation and visual validation in the same repo.
