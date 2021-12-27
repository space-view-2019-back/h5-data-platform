import { createApp } from "vue";
import router from "./router";
import store from "./store";
import App from "./App.vue";
import "./index.css";

import "leaflet/dist/leaflet.css";
import "@/utils/shp";

const app = createApp(App);
app.use(router);
app.use(store);
app.mount("#app");
