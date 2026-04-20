# HumanWorkForce - AI-Powered Recruitment Platform

![Node Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)
![React Version](https://img.shields.io/badge/react-19.2.0-blue)
![License](https://img.shields.io/badge/license-Private-red)

A modern React application for presenting AI-driven recruitment solutions.

## Features

- Multi-language support (English/French)
- Responsive design with dark mode
- AI-powered chat for recruitment assistance
- SEO optimized with meta tags
- Code splitting for optimal performance

## Tech Stack

- **Frontend**: React 19, Vite 7, React Router 7, i18next, Lenis, Motion
- **Testing**: Vitest, Playwright (E2E)
- **CI/CD**: GitHub Actions with Vercel deployment

## Setup

### Prerequisites

- Node.js >= 20.0.0
- npm >= 10

### Installation

```bash
npm install
npm run dev          # Development server on http://localhost:5173
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Lint code with ESLint
npm run type-check   # TypeScript type checking
```

### Testing

```bash
npm run test         # Run unit tests
npm run test:e2e     # Run E2E tests with Playwright
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_OPENAI_API_KEY=sk-...              # OpenAI API key (optional)
VITE_USE_MOCK_AI=true                   # Use mocked AI responses
```

## Project Structure

```
src/
├── assets/              # Global styles and assets
├── cfg/                 # App configuration
├── components/          # React components
├── display/             # Display components
│   ├── components/
│   │   ├── ui/         # UI components
│   │   └── utils/      # Utility components
│   └── pages/          # Application pages
├── locales/             # i18n translations (en/fr)
├── App.jsx              # Main App component
├── Main.jsx             # Application entry point
└── i18n.jsx             # i18next configuration
```

## Deployment

### Vercel

- Automatic deployments on push to main
- Preview deployments for pull requests
- SPA routing with rewrites to index.html

## License

Private project - HumanWorkForce
