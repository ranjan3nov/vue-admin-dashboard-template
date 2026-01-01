import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// Import global styles
import './styles/global.css'
import './styles/layout.css'
import './styles/utilities.css'
import './styles/active-links.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
