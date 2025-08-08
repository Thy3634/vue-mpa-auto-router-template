import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'
import { routes as allRoutes, handleHotUpdate } from 'vue-router/auto-routes'
import '../assets/style.css'

const routes = [allRoutes.find(route => route.path === '/nested')!]

const router = createRouter({
  history: createWebHistory(),
  routes,
})
if (import.meta.hot) {
  handleHotUpdate(router)
}

const app = createApp(App)
app.use(router)
app.mount('#app')