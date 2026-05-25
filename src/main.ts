import { createApp } from 'vue'
import { VueFire } from 'vuefire'
import { firebaseApp } from './config/firebase.ts'
import App from './App.vue'
import './assets/main.css'

createApp(App)
    .use(VueFire, { firebaseApp })
    .mount('#app')