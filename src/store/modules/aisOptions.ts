import * as L from "leaflet";

interface StateType {
  markers: L.Marker<any>[];
  aisShipLayer: any;
  totalShip: number;
  hasShip: boolean;
}

export default {
  namespaced: true,
  actions: {
    clearAisLayer({ commit }: any) {
      commit("clearMarkers");
      commit("setMarkers", []);
      commit("setAisShipLayer", null);
      commit("setTotalShip", null);
      commit("setHasShip", null);
    },
  },
  mutations: {
    //清除markers
    clearMarkers(state: any) {
      state.aisShipLayer?.removeMarkers(state.markers);
    },
    //设置markers
    setMarkers(state: any, value: L.Marker<any>[]) {
      state.markers = value;
    },
    //更新船舶数据图层
    setAisShipLayer(state: any, value: any) {
      state.aisShipLayer = value;
    },
    //设置船舶总数
    setTotalShip(state: any, value: number | null) {
      state.totalShip = value;
    },
    //设置是否存在船舶
    setHasShip(state: any, value: boolean) {
      state.hasShip = value;
    },
  },
  state: (): StateType => ({
    markers: [], //ais markers
    aisShipLayer: null, //ais船舶数据MarkersCanvas图层信息
    totalShip: 0, //船舶总数
    hasShip: false, //记录地图场景中是否存在船舶
  }),
  getters: {},
};
