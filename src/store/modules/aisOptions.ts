export default {
  namespaced: true,
  actions: {},
  mutations: {
    //设置ais船舶数据MarkersCanvas图层信息
    setAisShipLayer(state: any, value: any) {
      state.aisShipLayer = value;
    },
    //设置ais船舶数据MarkersCanvas图层信息
    setTotalShip(state: any, value: number | null) {
      state.totalShip = value;
    },
  },
  state: () => ({
    aisShipLayer: null, //ais船舶数据MarkersCanvas图层信息
    totalShip: null, //船舶总数
  }),
  getters: {},
};
