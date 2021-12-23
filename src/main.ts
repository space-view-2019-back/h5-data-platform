import { createApp } from "vue";
import router from "./router";
import store from "./store";
import App from "./App.vue";
import "./index.scss";
// Element Plus
import 'element-plus/theme-chalk/index.css'

import { components, plugins } from './utils/element'

import 'leaflet/dist/leaflet.css'
import '@/utils/shp'
import '@/utils/L.KML'

const app = createApp(App);
components.forEach((component: any) => {
  app.component(component.name, component)
})
plugins.forEach((plugin: any) => {
  app.use(plugin)
})
app.use(router);
app.use(store);
app.mount("#app");
