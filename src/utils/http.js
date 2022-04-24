/**
 * @file axios请求封装
 */
import axios from "axios";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import { getToken } from "@/utils/auth";

// 请求失败错误信息提示
function checkCode(message) {
  console.log({ message, type: "error", customClass: "deep-message" });
}

// 响应时间
axios.defaults.timeout = 10000;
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
    let tokenStr = getToken();
    if (tokenStr) {
      // let userInfo = JSON.parse(userInfoStr);
      config.headers.Authorization = tokenStr;
    }
    removePending(config); // 在一个ajax发送前执行一下取消操作
    // eslint-disable-next-line new-cap
    config.cancelToken = new cancelToken((cf) => {
      // 这里的ajax标识我是用请求地址&请求方式拼接的字符串，当然你可以选择其他的一些方式
      pending.push({ url: `${config.url}&${config.method}`, fn: cf });
    });
    return config;
  },
  (error) => Promise.reject(error)
);

// 添加返回拦截器
axios.interceptors.response.use(
  (response) => {
    NProgress.done();
    removePending(response.config); // 在一个ajax响应后再执行一下取消操作，把已经完成的请求从pending中移除
    const {
      data,
      data: { code },
    } = response || {};
    const listCode = [0, 1001, 1000, 1100];
    if (typeof response !== "undefined") {
      if (listCode.includes(code)) return data;
      if (response.status === 200) return response; //本地json数据
      if (response.data.msg) return response.data;
      if (response.data.status.infocode) return response; //天地图
      if (response.data.status) return response; //请求影像数据
      checkCode(response.data.message);
    }
    return "";
  },
  (error) => {
    NProgress.done();
    if (error && error.response) {
      switch (error.response.status) {
        case 400:
          error.message = "请求错误";
          break;
        case 401:
          error.message = "登录过期，请重新登录";
          // 跳到登录界面
          localStorage.clear();
          sessionStorage.clear();
          break;
        case 403:
          error.message = "拒绝访问";
          break;
        case 404:
          error.message = "请求失败";
          break;
        case 408:
          error.message = "请求超时";
          break;
        case 500:
          error.message = "服务器内部错误";
          break;
        case 501:
          error.message = "服务未实现";
          break;
        case 502:
          error.message = "无法连接服务器";
          break;
        case 503:
          error.message = "服务不可用";
          break;
        case 504:
          error.message = "连接服务器超时";
          break;
        case 505:
          error.message = "HTTP版本不受支持";
          break;
        default:
      }
    } else {
      // error.message = '无法连接服务器'
    }
    // 对返回的错误处理
    return Promise.reject(error);
  }
);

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
      instance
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
