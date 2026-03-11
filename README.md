# AI Agent Project

A React component-library workspace built with Vite. The repo currently acts as a development sandbox for building reusable UI primitives, display components, and page-level examples while the library structure is still taking shape.

## Goal

Create a reusable component system that is easy to grow, test, and document.

Current direction:

- build foundational UI primitives first
- compose those primitives into display components
- use the home page as a live playground for integration and visual checks
- support multiple languages from the start

## Tech Stack

- React 19
- Vite 7
- React Router 7
- i18next + react-i18next
- Lenis
- Motion
- ESLint 9

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

## Project Structure

```text
src/
	assets/                         global styles
	cfg/                            app-level configuration and hooks
	data/                           future data and auth-related modules
	display/
		components/
			ui/
				display/                  layout/display components
				element/                  standalone visual elements
			utils/
				base/                     reusable base primitives
		pages/                        example pages used as a sandbox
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
