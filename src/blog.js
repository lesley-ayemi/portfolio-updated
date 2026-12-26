import { createApp } from 'vue'
import BlogPage from './BlogPage.vue'
import { rotateFavicon } from './favicon.js'
import './style.css'

createApp(BlogPage).mount('#app')

rotateFavicon()
