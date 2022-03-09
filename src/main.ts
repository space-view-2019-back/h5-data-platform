import { createApp } from "vue";
import router from "./router";
import store from "./store";
import App from "./App.vue";

import "./router/permission";

import "leaflet/dist/leaflet.css";
import "./assets/style/common.less";
import "@/styles/search.scss";
import "@/styles/login.scss";

import "@/utils/shp";
import "@/utils/L.KML.js";
import "@/utils/leaflet.shpfile.js";
import "leaflet-canvas-marker"; //海量点
import "leaflet-velocity"; //风场
import "@/styles/leaflet-velocity.css"; //风场
// import "leaflet-polylinedecorator";

const app = createApp(App);
app.use(router);
app.use(store);
app.mount("#app");
