import { createApp } from "vue";
import router from "./router";
import store from "./store";
import App from "./App.vue";
import "./index.css";

<<<<<<< HEAD
import 'leaflet/dist/leaflet.css'
import '@/utils/shp'

=======
import "leaflet/dist/leaflet.css";
>>>>>>> fdf6f6a29263f74754e6559af4648535e23c928c
const app = createApp(App);
app.use(router);
app.use(store);
app.mount("#app");
