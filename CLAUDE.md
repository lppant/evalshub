# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

EvalsHub is a curated directory for open-source AI Agent evaluation products, built as a Next.js 16 application with React 19, TypeScript, and Tailwind CSS 4. It serves as a discovery platform for developers and researchers to find tools that help them evaluate, benchmark, and monitor their AI agents.

## Commands

### Development
```bash
npm run dev        # Start development server on http://localhost:3000
npm run build      # Build for production
npm start          # Start production server
npm run lint       # Run ESLint
```

## Architecture

### App Structure
The application uses Next.js App Router with the following structure:

- **`app/`** - Next.js App Router pages
  - `layout.tsx` - Root layout with font configuration (Geist Sans, Geist Mono) and ThemeProvider wrapper
  - `page.tsx` - Home page (client component) with search, filtering, and product grid
  - `tools/[id]/page.tsx` - Dynamic tool detail pages (server component) with SSG via `generateStaticParams()`

- **`components/`** - Shared React components
  - `ThemeProvider.tsx` - Client-side theme context provider with localStorage and system preference detection
  - `ThemeToggle.tsx` - Theme switcher UI component
  - `ProductCard.tsx` - Product card component for grid display

- **`data/`** - Static data
  - `products.ts` - Single source of truth for all product data; contains `Product` interface and `products` array

### Data Model
Products are defined in `data/products.ts` with the following structure:
```typescript
interface Product {
  id: string;              // URL-safe identifier for routing
  name: string;            // Display name
  tagline: string;         // Short one-liner
  category: ProductCategory;
  description: string;     // Full description
  features: string[];      // Key features list
  useCases: string[];      // Use case scenarios
  installation: string;    // Installation command
  documentation: string;   // Docs URL
  repoUrl: string;        // GitHub repository URL
  stars: number;          // GitHub stars count
  license: string;        // License type
}
```

### Categories
Six predefined categories in `ProductCategory` type:
- Behavioral Evaluation
- Web/Browser Agents
- Observability & Tracing
- General LLM Evals
- Benchmarking
- ML Platforms

### Theme System
- Manual theme toggle via `ThemeProvider` context
- Persists to localStorage
- Falls back to system preference on first load
- Uses class-based dark mode (`.dark` class on `<html>`)
- Light/dark modes defined in `app/globals.css` using CSS custom properties

### Routing
- Home page (`/`) displays filterable product grid
- Detail pages (`/tools/[id]`) are statically generated at build time
- Uses product `id` field for URL slugs

### Styling
- Tailwind CSS 4 with custom design tokens
- Color palette: zinc/purple/blue/emerald/amber/cyan/indigo
- Uses Geist Sans and Geist Mono fonts via `next/font/google`
- Gradient backgrounds and glassmorphism effects
- Responsive grid layouts

## Key Implementation Details

### Adding New Products
1. Add product entry to `products` array in `data/products.ts`
2. Ensure `id` is unique and URL-safe
3. Use existing category or add new one to `ProductCategory` type
4. Static pages will be generated automatically at build time

### Search & Filtering
Implemented client-side in `app/page.tsx`:
- Real-time search across product names and descriptions
- Category filter chips with color-coding
- Uses `useMemo` for filtered results
- Shows result count with active filters

### Static Site Generation
Detail pages use SSG with `generateStaticParams()` and `generateMetadata()` for SEO optimization. All product pages are pre-rendered at build time.

### Path Aliases
TypeScript configured with `@/*` alias mapping to project root (`tsconfig.json`).
