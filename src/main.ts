import { createApp } from "vue";
import router from "./router";
import store from "./store";
import App from "./App.vue";

import "./permission.ts";

import "leaflet/dist/leaflet.css";
import "./assets/style/common.less";
// import "@/assets/font/iconfont.css";
import "@/styles/index.scss";

import "@/utils/shp";
import "@/utils/L.KML.js";
import "@/utils/leaflet.shpfile.js";
import "leaflet-polylinedecorator"; //轨迹线

const app = createApp(App);
app.use(router);
app.use(store);
app.mount("#app");
