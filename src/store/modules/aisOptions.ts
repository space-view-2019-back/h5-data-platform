export default {
  namespaced: true,
  actions: {
    clearAisLayer({ commit }: any) {
      commit("setAisShipLayer", null);
      commit("setTotalShip", null);
      commit("setHasShip", null);
    },
  },
  mutations: {
    //设置ais船舶数据MarkersCanvas图层信息
    setAisShipLayer(state: any, value: any) {
      state.aisShipLayer = value;
    },
    //设置ais船舶数据MarkersCanvas图层信息
    setTotalShip(state: any, value: number | null) {
      state.totalShip = value;
    },
    //设置ais船舶数据MarkersCanvas图层信息
    setHasShip(state: any, value: boolean) {
      state.hasShip = value;
    },
  },
  state: () => ({
    aisShipLayer: null, //ais船舶数据MarkersCanvas图层信息
    totalShip: null, //船舶总数
    hasShip: false, //记录地图场景中是否存在船舶
  }),
  getters: {},
};
