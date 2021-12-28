import { createApp } from "vue";
import router from "./router";
import store from "./store";
import App from "./App.vue";

import "leaflet/dist/leaflet.css";
import "./index.scss";

import "@/utils/shp";
import "@/utils/L.KML";

const app = createApp(App);
app.use(router);
app.use(store);
app.mount("#app");
