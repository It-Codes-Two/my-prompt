import { createApp } from 'vue'
import { createHead } from '@unhead/vue/client'
import { VueFire, VueFireAuth } from 'vuefire'
import { firebaseApp } from './config/firebase'
import router from './router'
import App from './App.vue'
import 'driver.js/dist/driver.css'
import './assets/main.css'

const savedTheme = localStorage.getItem('mp-theme') ?? 'dark'
document.documentElement.setAttribute('data-theme', savedTheme)
const savedAccent = localStorage.getItem('mp-accent')
if (savedAccent) {
  document.documentElement.style.setProperty('--accent', savedAccent)
  document.documentElement.style.setProperty('--accent-bg', savedAccent.replace(')', ' / 0.12)'))
}

createApp(App)
  .use(createHead())
  .use(VueFire, {
    firebaseApp,
    modules: [VueFireAuth()],
  })
  .use(router)
  .mount('#app')