# Vue MPA Auto Router Template

This is a GitHub template for creating a Vue 3 application with TypeScript, Vue Router, and Multi-Page Application (MPA) mode using Vite.

## Features
- Vue 3 with TypeScript
- Vue Router for navigation
- Multi-Page Application (MPA) structure
- [unplugin-vue-router](https://uvr.esm.is/) for auto-generated routes
- Vite for fast development and build

## Project Structure
```
web-gpu/
├── App.vue
├── components/
│   └── Comp.vue
├── index.html
├── main.ts
├── nested/
│   ├── App.vue
│   ├── index.html
│   ├── main.ts
│   └── pages/
│       ├── [id].vue
│       └── index.vue
├── package.json
├── pages/
│   ├── about.vue
│   └── index.vue
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Getting Started
1. Click on "Use this template" button on GitHub to create a new repository
2. Clone your new repository
3. Install dependencies:
   ```bash
   pnpm install
   ```
4. Run development server:
   ```bash
   pnpm run dev
   ```
5. Build for production:
   ```bash
   pnpm run build
   ```
6. Preview the built application:
   ```bash
   pnpm run preview
   ```

## Pages
- Main Page: http://localhost:5173/
- Nest Page: http://localhost:5173/nest/
- Preview Page: http://localhost:5173/preview/
