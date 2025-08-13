import { createApp } from 'vue'
import { Quasar } from 'quasar'
import '@quasar/extras/material-icons/material-icons.css'
import 'quasar/src/css/index.sass'
import App from './App.vue'
import {router} from './routes/routes.js'

const app = createApp(App)

app.use(Quasar, {
  plugins: {},
  config: {
    brand: {
      primary: '#1976D2'
    }
  }
})

app.use(router)

app.mount('#app')