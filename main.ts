import { createApp } from 'vue'
import './assets/style.css'
import App from './App.vue'
import { routes as allRoutes, handleHotUpdate } from 'vue-router/auto-routes'
import { createRouter, createWebHistory } from 'vue-router'

const routes = allRoutes.filter(route => !['/nested'].includes(route.path))

const router = createRouter({
  history: createWebHistory(),
  routes,
})
if (import.meta.hot) {
  handleHotUpdate(router)
}

createApp(App)
.use(router)
.mount('#app')
