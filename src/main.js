import { createApp } from 'vue'
import App from './App.vue'
import { scrollToHashTarget } from './anchor-scroll.js'
import './style.css'

createApp(App).mount('#app')

scrollToHashTarget()
