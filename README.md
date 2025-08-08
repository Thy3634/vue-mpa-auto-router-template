# Vue MPA Auto Router Template

English | [中文](README-zh-CN.md)

A powerful GitHub template for creating modern, scalable Multi-Page Applications (MPA) with [Vue 3](https://vuejs.org/), [TypeScript](https://www.typescriptlang.org/), and [Vite](https://vitejs.dev/). This template leverages [Vue Router](https://router.vuejs.org/) and [unplugin-vue-router](https://uvr.esm.is/) for automatic route generation, providing an efficient development experience.

## ✨ Features

- 🚀 **Vue 3**: Build reactive user interfaces with the latest Vue.js features
- 🔒 **TypeScript**: Add static typing to your Vue components for better maintainability
- 🧭 **Vue Router**: Implement client-side navigation with advanced routing capabilities
- 📄 **Multi-Page Application (MPA)**: Structure your app with multiple entry points
- 🔄 **Auto-generated Routes**: Use unplugin-vue-router for automatic route configuration
- ⚡ **Vite**: Enjoy lightning-fast development server and optimized builds
- 📦 **PNPM**: Efficient package management with PNPM

## 📁 Project Structure

```
vue-mpa-auto-router-template/
├── 📁components/         # Reusable Vue components
│   └── Comp.vue
├── 📁nested/             # Nested page example
│   ├── App.vue           # Root component for nested app
│   ├── index.html        # Entry point for nested app
│   ├── main.ts           # Main file for nested app
│   └── 📁pages/          # Pages for nested app
│       ├── [id].vue      # Dynamic route example
│       └── index.vue     # Nested app home page
├── 📁pages/              # Main page example
│   ├── about.vue
│   └── index.vue
├── 📁assets/
│   └── style.css
├── App.vue               # Root component for main page
├── index.html            # Main page entry point
├── main.ts               # Main file for main page
├── package.json          # Project dependencies
├── pnpm-lock.yaml        # PNPM lock file
├── pnpm-workspace.yaml   # PNPM workspace configuration
├── tsconfig.app.json     # TypeScript configuration for app
├── tsconfig.json         # Root TypeScript configuration
├── tsconfig.node.json    # TypeScript configuration for Node.js
├── typed-router.d.ts     # Type definitions for router, automatically generated
└── vite.config.ts        # Vite configuration
```

## 🚀 Getting Started

1. **Create a new repository** using this template by clicking the "Use this template" button on GitHub, or clone this repository to your local machine.
2. **Install dependencies** using PNPM:
   ```bash
   pnpm install
   ```
3. **Start the development server**:
   ```bash
   pnpm run dev
   ```
4. **Build for production**:
   ```bash
   pnpm run build
   ```
5. **Preview the production build**:
   ```bash
   pnpm run preview
   ```


## 📄 License

This project is licensed under the [MIT License](LICENSE).
