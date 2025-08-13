import { createApp } from 'vue'
import { createNotivue } from 'notivue'
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import ToastService from 'primevue/toastservice';
// import './style.css'
import App from './App.vue'
import router from './router'

// import "bootstrap/dist/css/bootstrap.min.css"
// import "bootstrap/dist/js/bootstrap"
// import "bootstrap-icons/font/bootstrap-icons.css"

// import "tailwindcss"

import 'primeicons/primeicons.css'

import 'notivue/notification.css' // Only needed if using built-in <Notification />
import 'notivue/animations.css' // Only needed if using default animations

const notivue = createNotivue({
    position: 'top-right'
})

createApp(App)
.use(notivue)
.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            prefix: 'p',
            darkModeSelector: 'system',
            cssLayer: false
        }
    }
})
.use(ToastService)
.use(router)
.mount('#app')