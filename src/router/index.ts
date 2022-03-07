import { createRouter, createWebHashHistory } from "vue-router";
// import Home from "@/views/Home.vue";
import Layout from "@/layout/layout.vue";
import Index from "@/views/index/Index.vue";
import Page404 from "@/views/404.vue";
const Blog = () => import("@/views/blog/index.vue");
const DataPage = () => import("@/views/dataPage/index.vue");
const Project = () => import("@/views/project/index.vue");
const Search = () => import("@/views/search/index.vue");
const Login = () => import("@/views/login/Login.vue");

//测试环境路由
const routes = [
  {
    name: "首页面板",
    path: "/",
    component: Search,
    redirect: "/search",
    hidden: true,
  },
  {
    name: "Search",
    path: "/search",
    component: Search,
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
//     component: Search
//   },
//   {
//     name: "Login",
//     path: "/login",
//     component: Login
//   },
//   // ...modules,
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

//挂载路由导航守卫,控制页面权限
// router.beforeEach((to, from, next) => {
//   //to将要访问的路径
//   //from代表从哪个路径跳转而来
//   //next是一个函数，表示放行
//   if (to.path === '/login') return next();
//   const tokenStr = window.sessionStorage.getItem('token')
//   if (!tokenStr) return next('/login')
//   next()
// })

export default router;
