import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// PrimeVue
import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'
import ToastService from 'primevue/toastservice'
import ConfirmationService from 'primevue/confirmationservice'

import 'primeflex/primeflex.css'
import 'primeicons/primeicons.css'

// Import global styles
import './styles/global.css'
import './styles/layout.css'
import './styles/active-links.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            prefix: 'p',
            darkModeSelector: '[data-layout-mode="dark"]'
        }
    }
})
app.use(ToastService)
app.use(ConfirmationService)

import Tooltip from 'primevue/tooltip'
app.directive('tooltip', Tooltip)

app.mount('#app')
