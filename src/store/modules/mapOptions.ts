export default {
  namespaced: true,
  actions: {
    searchImage(context: any, value: any) {
      setTimeout(() => {
        context.commit('toggleShowResult', value)
      }, 3000);
    }
  },
  mutations: {
    //影像搜索结果面板显示与隐藏
    toggleShowResult(state: any, value: boolean) {
      console.log(value);
      if (value !== undefined) {
        state.isShowResult = value;
      } else {
        state.isShowResult = !state.isShowResult
      }
    },
    //感兴趣区域绘制面板显示与隐藏
    toggleShowDrawPanel(state: any) {
      state.isFilterPanel = false;
      state.isDrawPanel = !state.isDrawPanel;
    },
    //感兴趣区域绘制面板隐藏
    hiddenShowDrawPanel(state: any, value: boolean) {
      state.isDrawPanel = value;
    },
    //过滤查询影像面板显示与隐藏
    toggleShowFilterPanel(state: any) {
      state.isDrawPanel = false;
      state.isFilterPanel = !state.isFilterPanel;
    },
  },
  state: () => ({
    map: null,
    lng: '',
    lat: '',
    isShowResult: false, //搜索之后的影像结果展示面板
    isDrawPanel: false, //显示绘制面板
    isFilterPanel: false, //显示影像过滤条件面板
  }),
  getters: {
  }
}