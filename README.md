# HumanWorkForce - AI-Powered Recruitment Platform

A modern React application for exploring and presenting AI-driven recruitment solutions with a fast, lightweight interface.

## Features

- Multi-language support (English/French)
- Responsive design with dark mode
- AI-powered chat for recruitment assistance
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

## Security Notes

- OpenAI API key is now securely proxied through the backend
- No client-side key exposure
- All dependencies audited and vulnerabilities fixed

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

Base primitives in `src/display/components/utils/base/`:

- Button
- Form
- Image
- Input
- Option
- Search
- Select

UI components in `src/display/components/ui/`:

- Header
- Footer
- LanguageSwitcher
- DisplayMode
- Card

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

To turn this into a real library, the next high-value improvements are:

1. Create a clear export surface with barrel files so components can be imported consistently.
2. Standardize component APIs, naming, and styling conventions across base and UI layers.
3. Add documentation examples for each component, either in markdown pages or a tool like Storybook.
4. Add tests for rendering, interaction, and accessibility-critical behavior.
5. Decide whether this repo will remain an app playground or become a distributable package.

## Notes

The existing home page and routing setup can continue to serve as a showcase area while the component library matures. That is a practical setup during early development because it keeps implementation and visual validation in the same repo.
