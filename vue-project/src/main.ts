import { createApp } from 'vue'
import App from './App.vue'
import router from './routes' // <-- Apuntamos a tu carpeta "routes"
import "./assets/main.css";

const app = createApp(App)

app.use(router)

app.mount('#app')