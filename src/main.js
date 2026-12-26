import { createApp } from 'vue'
import App from './App.vue'
import { scrollToHashTarget } from './anchor-scroll.js'
import { rotateFavicon } from './favicon.js'
import './style.css'

createApp(App).mount('#app')

rotateFavicon()

scrollToHashTarget()
