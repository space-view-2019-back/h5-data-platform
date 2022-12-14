/**
 * @file axios请求封装
 */
import axios from "axios";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import { getSessionToken, removeSessionToken } from "@/utils/auth";

// 请求失败错误信息提示
function checkCode(message) {
  console.log({ message, type: "error", customClass: "deep-message" });
}

// 判断当前路由是否在白名单中
function routerInWhiteList() {
  const whiteList = ["/login", "/register", "/404"]; // 白名单
  const hrefSplit = location.href.split("#");
  const route = hrefSplit[1];
  if (route && whiteList.includes(route)) {
    return true;
  }
}

// 响应时间
axios.defaults.timeout = 1000 * 60;
// `withCredentails`选项表明了是否是跨域请求
axios.defaults.withCredentials = false;
// 设置默认请求头
axios.defaults.headers = {
  "X-Requested-With": "XMLHttpRequest",
  "Content-Type": "application/json; charset=UTF-8;",
};

const pending = []; // 声明一个数组用于存储每个ajax请求的取消函数和ajax标识
const cancelToken = axios.CancelToken;
const removePending = (config) => {
  const resUrl = `${config.url}&${config.method}`;
  // eslint-disable-next-line no-restricted-syntax
  for (const p in pending) {
    if (pending[p].url === resUrl) {
      // 当当前请求在数组中存在时执行函数体
      pending[p].fn(); // 执行取消操作
      pending.splice(p, 1); // 把这条记录从数组中移除
    }
  }
};

// 添加请求拦截器
axios.interceptors.request.use(
  (config) => {
    NProgress.start();
    /* 判断是否是向服务后端发送请求，若是则header携带token */
    let isRouterInWhiteList = routerInWhiteList();
    if (isRouterInWhiteList) {
      removeSessionToken();
    } else {
      let tokenStr = getSessionToken();
      config.headers.Authorization = tokenStr;
    }
    // removePending(config); // 在一个ajax发送前执行一下取消操作
    // // eslint-disable-next-line new-cap
    // config.cancelToken = new cancelToken((cf) => {
    //   // 这里的ajax标识我是用请求地址&请求方式拼接的字符串，当然你可以选择其他的一些方式
    //   pending.push({ url: `${config.url}&${config.method}`, fn: cf });
    // });
    return config;
  },
  (error) => Promise.reject(error)
);

// 添加返回拦截器
axios.interceptors.response.use(
  (response) => {
    NProgress.done();
    // removePending(response.config); // 在一个ajax响应后再执行一下取消操作，把已经完成的请求从pending中移除
    if (response.status === 200) {
      return handleSuccessResponse(response);
    } else {
      Promise.reject(res);
    }
  },
  (error) => {
    NProgress.done();
    if (error && error.response) {
      // 请求已发出，但是不在2xx的范围
      handleResponseError(error.response.status, error.response.data.message);
      return Promise.reject(error.response);
    } else {
      window.$message.error("网络连接超时，请检查网络环境");
      return Promise.reject(error);
    }
  }
);

/**
 * 处理请求响应
 */
const handleSuccessResponse = (res) => {
  let data = res.data;
  if (data instanceof String) {
    data = JSON.parse(data);
  }
  let { code, msg, status } = data;
  /* 状态不存在或为true直接返回 */
  if (status || status === undefined) {
    return res;
  }
  /* 状态错误，进行对应处理 */
  window.$message.error(msg);
  switch (code) {
    case "20011": // 登陆已过期,请重新登陆
      removeSessionToken();
      location.reload(); // 为了重新实例化vue-router对象 避免bug
      break;
    default:
  }
  return res;
};

/**
 * 请求失败后的错误统一处理
 * @param {Number} status 请求失败的状态码
 * @param {String} other 错误说明
 */
const handleResponseError = (status, other = "") => {
  // 状态码判断
  switch (status) {
    case 404:
      window.$message.error("错误, 请求的资源不存在");
      break;
    default:
      window.$message.error(`错误, ${other}`);
  }
};

export default {
  async get(url, params) {
    try {
      const res = await axios.get(url, { params });
      return typeof res.data !== "undefined" && res.data;
    } catch (err) {
      return checkCode(err.message);
    }
  },
  async post(url, params) {
    try {
      const res = await axios({
        method: "post",
        url,
        data: params,
      });
      return typeof res.data !== "undefined" && res.data;
    } catch (err) {
      console.log(err);
      return checkCode(err.message);
    }
  },
  async put(url, params) {
    try {
      const res = await axios({
        method: "put",
        url,
        data: params,
      });
      return typeof res.data !== "undefined" && res.data;
    } catch (err) {
      return checkCode(err.message);
    }
  },
  async delete(url, params) {
    try {
      const res = await axios.delete(url, { params });
      return typeof res.data !== "undefined" && res.data;
    } catch (err) {
      return checkCode(err.message);
    }
  },
  async all(url, params) {
    try {
      const res = await axios.all(url, { params });
      return typeof res.data !== "undefined" && res.data;
    } catch (err) {
      return checkCode(err.message);
    }
  },
  /**
   * post方法,content-type为application/json
   * @param {String} url [请求的url地址]
   * @param {Object} params [请求时携带的参数]
   * @param {Object} config [请求时携带的config]
   */
  postJson(
    url,
    params,
    config = { headers: { "content-type": "application/json;charset=UTF-8" } }
  ) {
    return new Promise((resolve, reject) => {
      axios
        .post(url, params, config)
        .then((res) => {
          resolve(res);
        })
        .catch((err) => {
          reject(err);
        });
    });
  },
};
