import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// https://uvr.esm.is/
import vueRouter from 'unplugin-vue-router/vite'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  // 启用MPA模式
  appType: 'mpa',
  plugins: [
    // ⚠️ Vue must be placed after VueRouter()
    vueRouter({
      routesFolder: [
        {
          src: 'pages',
        },
        {
          src: 'nested/pages',
          path: (file) => {
            const prefix = 'nested'
            // remove the everything before prefix and removes /pages
            // /nested/pages/index.vue -> /nested/index.vue
            return file.slice(file.lastIndexOf(prefix)).replace('/pages', ``)
          },
        }
      ],
      exclude: ['**/components/**'],
    }),
    vue(),
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        nested: resolve(__dirname, 'nested/index.html'),
      },
    },
  },
})
