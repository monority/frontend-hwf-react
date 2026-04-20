# Contributing to HumanWorkForce

Thank you for your interest in contributing to HumanWorkForce! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

Be respectful, inclusive, and collaborative. We expect all contributors to adhere to professional and respectful communication.

## Getting Started

### Prerequisites

- Node.js >= 20.0.0
- npm >= 10
- Git

### Setup

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/your-username/hwf-app-react.git
   cd hwf-app-react
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a branch for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Making Changes

1. **Create a feature branch** from `main`
2. **Make your changes** following the coding standards
3. **Test your changes**:
   ```bash
   npm run test
   npm run lint
   npm run type-check
   ```
4. **Format your code**:
   ```bash
   npm run format
   ```
5. **Commit your changes** with clear messages
6. **Push to your fork** and create a pull request

### Commit Message Convention

Use clear and descriptive commit messages:

```
feat: add new language switcher component
fix: resolve mobile navigation bug
docs: update README with deployment instructions
style: format code with prettier
refactor: simplify component structure
test: add unit tests for Button component
chore: update dependencies
```

## Coding Standards

### Code Style

- Use **Prettier** for code formatting (configured in `.prettierrc.json`)
- Use **ESLint** for linting (configured in `eslint.config.js`)
- Follow **TypeScript** best practices

### Component Structure

```jsx
// 1. Imports
import React from 'react';
import { cn } from '@/utils/cn';

// 2. Types/interfaces
interface ButtonProps {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

// 3. Component
export const Button = ({ variant = 'primary', children }: ButtonProps) => {
  return (
    <button className={cn('button', variant)}>
      {children}
    </button>
  );
};
```

### File Naming

- Components: `PascalCase.jsx` (e.g., `Button.jsx`)
- Utilities: `camelCase.js` (e.g., `formatDate.js`)
- Styles: `kebab-case.css` (e.g., `button.css`)
- Tests: `ComponentName.test.jsx`

### Import Order

```jsx
// 1. React
import React, { useState } from 'react';

// 2. External libraries
import { motion } from 'motion';

// 3. Internal imports
import { Button } from '@components/ui/Button';
import { formatDate } from '@utils/formatDate';

// 4. Styles
import './Component.css';
```

## Testing

### Unit Tests

Write unit tests for components and utilities:

```jsx
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders children correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
});
```

### E2E Tests

Write E2E tests for critical user flows:

```jsx
import { test, expect } from '@playwright/test';

test('user can navigate to pricing page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /pricing/i }).click();
  await expect(page).toHaveURL(/.*pricing/);
});
```

### Running Tests

```bash
# Unit tests
npm run test
npm run test:coverage

# E2E tests
npm run test:e2e
npm run test:e2e:ui

# Security tests
npm run test:security
```

## Accessibility

### ARIA Labels

Ensure interactive elements have proper ARIA labels:

```jsx
<button aria-label="Close dialog" onClick={onClose}>
  ×
</button>
```

### Semantic HTML

Use semantic HTML elements:

```jsx
// Good
<nav aria-label="Main navigation">
  <ul>
    <li><a href="/">Home</a></li>
  </ul>
</nav>

// Avoid
<div className="nav">
  <div className="nav-item">Home</div>
</div>
```

### Keyboard Navigation

Ensure all interactive elements are keyboard accessible:

```jsx
<button
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick();
    }
  }}
>
  Click me
</button>
```

## Security

### Sensitive Data

- Never commit API keys, tokens, or passwords
- Use environment variables for sensitive configuration
- Check that `.env` is in `.gitignore`

### Dependencies

- Run `npm audit` before committing
- Update dependencies regularly
- Review security advisories

### Code Review

Security considerations during review:
- Input validation
- Output encoding
- Authentication/authorization
- Error handling
- Logging (avoid sensitive data)

## Internationalization (i18n)

### Adding Translations

1. Add translation keys to both language files:

```json
// src/locales/en/common.json
{
  "welcome": "Welcome"
}

// src/locales/fr/common.json
{
  "welcome": "Bienvenue"
}
```

2. Use translations in components:

```jsx
import { useTranslation } from 'react-i18next';

const Component = () => {
  const { t } = useTranslation();
  return <h1>{t('welcome')}</h1>;
};
```

## Pull Request Process

### Before Submitting

1. **Update documentation** if needed
2. **Add tests** for new features
3. **Run all tests** and ensure they pass
4. **Update CHANGELOG.md** with your changes
5. **Rebase** your branch on latest main

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests added/updated
- [ ] E2E tests added/updated
- [ ] Manual testing completed

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] All tests passing
```

## Release Process

Releases are managed by maintainers:

1. Update version in `package.json`
2. Update `CHANGELOG.md`
3. Create git tag
4. Deploy to production

## Questions or Issues?

- Open an issue for bugs or feature requests
- Start a discussion for questions or proposals
- Contact maintainers for security issues (see `public/.well-known/security.txt`)

## License

By contributing, you agree that your contributions will be licensed under the same license as the project.
