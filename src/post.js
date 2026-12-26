import { createApp } from 'vue'
import PostPage from './PostPage.vue'
import { rotateFavicon } from './favicon.js'
import './style.css'

createApp(PostPage).mount('#app')

rotateFavicon()
