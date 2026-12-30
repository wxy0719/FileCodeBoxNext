import { createApp } from 'vue'
import './styles/main.css'
import App from './App.vue'
import { router } from './router'
import { loadSite } from './stores/site'
import './stores/prefs'

loadSite()
createApp(App).use(router).mount('#app')

if ('serviceWorker' in navigator) {
  const apiBase = (import.meta.env.VITE_API_BASE || '').replace(/\/$/, '')
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(`${apiBase}/sw.js`, { scope: `${apiBase}/` })
      .catch(() => undefined)
  })
}
