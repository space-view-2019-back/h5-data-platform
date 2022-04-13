import type { RouteRecordRaw } from "vue-router";
import { createRouter, createWebHashHistory } from "vue-router";
// import Home from "@/views/Home.vue";
import Layout from "@/layout/layout.vue";
import Index from "@/views/index/Index.vue";
import Page404 from "@/views/404.vue";
const Blog = () => import("@/views/blog/index.vue");
const DataPage = () => import("@/views/dataPage/index.vue");
const Project = () => import("@/views/project/index.vue");
const Search = () => import("@/views/search/index.vue");
const Ais = () => import("@/views/ais/index.vue");
const Wind = () => import("@/views/wind/index.vue");
const Login = () => import("@/views/login/Login.vue");
const Register = () => import("@/views/login/Register.vue");

//测试环境路由
const routes: RouteRecordRaw[] = [
  {
    name: "首页面板",
    path: "/",
    component: Search,
    redirect: "/search",
  },
  {
    name: "Search",
    path: "/search",
    component: Search,
  },
  {
    name: "Ais",
    path: "/ais",
    component: Ais,
  },
  {
    name: "Wind",
    path: "/wind",
    component: Wind,
  },
  {
    name: "Login",
    path: "/login",
    component: Login,
  },
  {
    name: "Register",
    path: "/register",
    component: Register,
  },
  {
    path: "/:w+",
    name: "*",
    component: Page404,
  },
];

//生产环境路由
// const routes = [
//   {
//     name: "首页面板",
//     path: "/",
//     component: Layout,
//     redirect: "/index",
//     hidden: true,
//     children: [
//       {
//         name: "首页",
//         path: "/index",
//         component: Index,
//       },
//       {
//         name: "博客",
//         path: "/blog",
//         component: Blog,
//       },
//       {
//         name: "数据",
//         path: "/data",
//         component: DataPage,
//       },
//       {
//         name: "项目",
//         path: "/project",
//         component: Project,
//       },
//     ],
//   },
//   {
//     name: "Search",
//     path: "/search",
//     component: Search,
//   },
//   {
//     name: "Login",
//     path: "/login",
//     component: Login,
//   },
//   {
//     name: "Register",
//     path: "/register",
//     component: Register,
//   },
//   {
//     path: "/:w+",
//     name: "*",
//     component: Page404,
//   },
// ];

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
