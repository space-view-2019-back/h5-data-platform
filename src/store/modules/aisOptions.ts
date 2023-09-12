import * as L from "leaflet";

interface StateType {
  totalShip: number | null;
  hasShip: boolean;
}

export default {
  namespaced: true,
  actions: {
    clearAisLayer({ commit }: any) {
      window.aisShipLayer?.removeMarkers(window.markers);
      window.aisShipLayer?.remove();
      window.aisShipLayer = null;
      window.markers = [];
      commit("setTotalShip", null);
      commit("setHasShip", null);
    },
  },
  mutations: {
    //设置船舶总数
    setTotalShip(state: StateType, value: number | null) {
      state.totalShip = value;
    },
    //设置是否存在船舶
    setHasShip(state: StateType, value: boolean) {
      state.hasShip = value;
    },
  },
  state: (): StateType => ({
    totalShip: 0, //船舶总数
    hasShip: false, //记录地图场景中是否存在船舶
  }),
  getters: {},
};
