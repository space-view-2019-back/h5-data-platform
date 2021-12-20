import { createStore } from "vuex";
import mapOptions from './modules/mapOptions'

const store = createStore({
  state: {
    count: 0,
  },
  mutations: {
    increment(state) {
      state.count++;
    },
  },
  getters: {},
  actions: {},
  modules: {
    mapOptions
  }
  // 如果需要数据持久化，需要单独下载安装vuex-persistedstate: npm installvuex-persistedstate@4
  // plugins: [
  //     createPersistedState({
  //         storage: window.sessionStorage // 修改存储的状态
  //     })
  // ] // 状态持久化
});

export default store;
