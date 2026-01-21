# AGENTS.md

This file contains guidelines and commands for agentic coding agents working in this repository.

## Repository Structure

This is a Turborepo monorepo with the following structure:

- `apps/web/` - Next.js 16 application (main portfolio site)
- `packages/ui/` - Shared UI components
- `packages/eslint-config/` - Shared ESLint configurations
- `packages/typescript-config/` - Shared TypeScript configurations

## Build & Development Commands

### Root Level Commands

```bash
# Development (starts all apps)
npm run dev

# Build all packages
npm run build

# Lint all packages
npm run lint

# Type checking all packages
npm run check-types

# Format code
npm run format
```

### App-Specific Commands (apps/web/)

```bash
# Development server (port 3000)
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Lint with zero warnings tolerance
npm run lint

# Type checking with Next.js type generation
npm run check-types
```

### Running Single Tests

This repository does not currently have a test suite configured. When adding tests, use the framework specified in package.json and run with `npm test` or framework-specific commands.

## Code Style Guidelines

### TypeScript Configuration

- Strict mode enabled
- No unchecked indexed access (`noUncheckedIndexedAccess: true`)
- Target: ES2022, Module: NodeNext
- React 19 with new JSX transform (no `React` import needed for components)

### ESLint Rules

- Base config: TypeScript recommended + Prettier
- Next.js config: React recommended + Next.js core web vitals
- React Hooks rules enforced
- Zero warnings tolerance in CI
- Turbo environment variables must be declared

### Import Organization

```typescript
// 1. React/Next.js imports
import { useEffect } from "react";
import { NextPage } from "next";

// 2. Third-party libraries
import { createChat } from "@n8n/chat";
import { motion } from "framer-motion";

// 3. Internal packages (use @repo/ prefix)
import { Button } from "@repo/ui";

// 4. Local components (relative imports)
import MotionFade from "./animations/MotionFade";
```

### Component Conventions

- Use `"use client";` directive for client components
- Default exports for components, named exports for utilities
- Props interfaces defined inline or above component
- Use `ReactNode` type for children prop
- Optional props with `className?: string` pattern

### Naming Conventions

- Components: PascalCase (e.g., `HeroSection`, `N8NChatClient`)
- Files: PascalCase for components, camelCase for utilities
- Variables: camelCase
- Constants: UPPER_SNAKE_CASE
- Interfaces: PascalCase with `Props` suffix for component props

### Styling Guidelines

- Tailwind CSS for all styling
- Use utility classes, avoid custom CSS when possible
- Responsive design with `md:`, `lg:` prefixes
- Dark theme by default (bg-black, text-white)
- Gradient text for headings: `bg-clip-text text-transparent bg-gradient-to-r`

### Error Handling

- Use try-catch blocks for async operations
- Type guards for runtime type checking
- Proper error boundaries in React components
- Console errors only in development

### File Structure Patterns

```
app/
├── components/
│   ├── animations/
│   └── [ComponentName].tsx
├── fonts/
├── types/
└── globals.css
```

### Performance Guidelines

- Use `useRef` for initialization flags
- Implement proper cleanup in useEffect
- Lazy load heavy components when possible
- Optimize images and assets

### Git & Commit Guidelines

- Conventional commits preferred
- No secrets or API keys in commits
- Run lint and type check before committing
- Use descriptive commit messages

## Development Workflow

1. Always run `npm run lint` and `npm run check-types` before submitting changes
2. Follow the existing component patterns and naming conventions
3. Use the shared UI package when possible
4. Test responsive design at multiple breakpoints
5. Ensure proper TypeScript types for all props and state

## Technology Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript 5.9.2
- **Styling**: Tailwind CSS 4.1.17
- **Animations**: Framer Motion 12.23.25
- **Package Manager**: npm 10.9.3
- **Monorepo**: Turborepo 2.6.1
- **Node Version**: >=18

## Special Considerations

- This is a portfolio site showcasing software engineering work
- Bilingual content (Spanish/English) - default language is Spanish
- Chat integration with n8n for assistant functionality
- Performance and accessibility are priorities
- Mobile-first responsive design required
