import { createRouter, createWebHashHistory } from "vue-router";
import Home from "@/views/Home.vue";
import Layout from "@/layout/layout.vue";
import Index from "@/views/index/Index.vue";

const routesModules = import.meta.globEager("../views/**/*.js");
const modules: any[] = [];
Object.keys(routesModules).forEach((key) => {
  modules.push(...routesModules[key].default);
});

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    name: "首页",
    path: "/index1",
    component: Layout,
    redirect: "/index",
    hidden: true,
    children: [
      {
        name: "首页面板",
        path: "/index",
        component: Index,
      },
    ],
  },
  ...modules,
];

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
