# Vue MPA 自动路由模板

一个功能强大的GitHub模板，用于创建基于[Vue 3](https://vuejs.org/)、[TypeScript](https://www.typescriptlang.org/)和[Vite](https://vitejs.dev/)的现代化、可扩展的多页应用程序(MPA)。该模板利用[Vue Router](https://router.vuejs.org/)和[unplugin-vue-router](https://uvr.esm.is/)实现自动路由生成，提供高效的开发体验。

## ✨ 特性

- 🚀 **Vue 3**：使用最新的Vue.js特性构建响应式用户界面
- 🔒 **TypeScript**：为Vue组件添加静态类型，提高可维护性
- 🧭 **Vue Router**：实现具有高级路由功能的客户端导航
- 📄 **多页应用程序(MPA)**：使用多个入口点构建应用程序
- 🔄 **自动生成路由**：使用 unplugin-vue-router 实现路由自动配置
- ⚡ **Vite**：享受闪电般快速的开发服务器和优化的构建
- 📦 **PNPM**：使用PNPM进行高效的包管理

## 📁 项目结构

```
vue-mpa-auto-router-template/
├── 📁components/         # 可复用的Vue组件
│   └── Comp.vue
├── 📁nested/             # 嵌套页面示例
│   ├── App.vue           # 嵌套页面的根组件
│   ├── index.html        # 嵌套页面的入口点
│   ├── main.ts           # 嵌套页面的主文件
│   └── 📁pages/          # 嵌套页面的页面
│       ├── [id].vue      # 动态路由示例
│       └── index.vue     # 嵌套页面的首页
├── 📁pages/              # 主页面示例
│   ├── about.vue
│   └── index.vue
├── 📁assets/             # 静态资源
│   └── style.css
├── App.vue               # 主页面的根组件
├── index.html            # 主页面入口点
├── main.ts               # 主页面的主文件
├── package.json          # 项目依赖
├── pnpm-lock.yaml        # PNPM锁定文件
├── pnpm-workspace.yaml   # PNPM工作区配置
├── tsconfig.app.json     # 应用的TypeScript配置
├── tsconfig.json         # 根TypeScript配置
├── tsconfig.node.json    # Node.js的TypeScript配置
├── typed-router.d.ts     # 路由的类型定义，自动生成
└── vite.config.ts        # Vite配置
```

## 🚀 快速开始

1. **创建新仓库**，点击GitHub上的"Use this template"按钮，或直接克隆此仓库到本地
2. **安装依赖**使用PNPM：
   ```bash
   pnpm install
   ```
3. **启动开发服务器**：
   ```bash
   pnpm run dev
   ```
4. **构建生产版本**：
   ```bash
   pnpm run build
   ```
5. **预览生产构建**：
   ```bash
   pnpm run preview
   ```

## 🌐 页面访问

开发服务器运行后，您可以访问以下页面：

- **主页面**：http://localhost:5173/
- **关于页面**：http://localhost:5173/about
- **嵌套应用**：http://localhost:5173/nest/
- **动态路由示例**：http://localhost:5173/nest/123（将123替换为任意ID）

## 📄 许可证

本项目采用[MIT许可证](LICENSE)。