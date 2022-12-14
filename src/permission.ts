import router from "@/router";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import { getSessionToken } from "@/utils/auth";
const whiteList = ["/login", "/register", "/404"]; // 白名单,不需要登录的路由

//挂载路由导航守卫,控制页面权限
router.beforeEach((to, from) => {
  /* 进度条显示 */
  NProgress.start();
  /* 变更页面标题为跳转到的页面 */
  document.title = to.name ? (to.name as string) : "未知页面";
  const tokenStr = getSessionToken();
  /* 1用户已登录,放行 */
  if (tokenStr) {
    return;
  }

  /* 2用户未登录 */
  if (whiteList.indexOf(to.path) !== -1) {
    // 访问白名单内路径直接放行
    return;
  } else {
    router.push({ path: "/login" });
    /* 如果是从/login访问需要授权的页面未登录会跳转回/login不会触发afterEach中事件 */
    document.title = "登录页";
    NProgress.done();
  }
});

router.afterEach(() => {
  NProgress.done();
});
