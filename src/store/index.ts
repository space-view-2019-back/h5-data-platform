import { createStore } from "vuex";
import aisOptions from "./modules/aisOptions";
import mapOptions from "./modules/mapOptions";

const store = createStore({
  state: {
    count: 0,
    isLargeDisplay: true,
  },
  mutations: {
    increment(state) {
      state.count++;
    },
    // 设置屏幕尺寸是否为大尺寸
    setLargeDisplay(state: any, value: boolean) {
      state.isLargeDisplay = value;
    },
  },
  getters: {},
  actions: {},
  modules: {
    aisOptions,
    mapOptions,
  },
  // 如果需要数据持久化，需要单独下载安装vuex-persistedstate: npm installvuex-persistedstate@4
  // plugins: [
  //     createPersistedState({
  //         storage: window.sessionStorage // 修改存储的状态
  //     })
  // ] // 状态持久化
});

export default store;
