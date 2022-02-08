import { createApp } from "vue";
import router from "./router";
import store from "./store";
import App from "./App.vue";

import "leaflet/dist/leaflet.css";
import "./assets/style/common.less";
import "@/styles/search.scss";
import "@/styles/login.scss";

import "@/utils/shp";
import "@/utils/L.KML.js";

const app = createApp(App);
app.use(router);
app.use(store);
app.mount("#app");
