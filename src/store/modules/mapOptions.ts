export default {
  namespaced: true,
  actions: {
    // searchImage(context: any, value: any) {
    //   setTimeout(() => {
    //     context.commit('toggleShowResult', value)
    //     // context.commit('hiddenShowLoading', false)
    //   }, 1500);
    // }
  },
  mutations: {
    //更新map
    updateMap(state: any, value: {}) {
      state.map = value
    },
    //影像搜索结果面板显示与隐藏
    toggleShowResult(state: any, value: boolean) {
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
    //感兴趣区域绘制面板显示隐藏
    hiddenShowDrawPanel(state: any, value: boolean) {
      state.isDrawPanel = value;
    },
    //过滤查询影像面板显示与隐藏
    toggleShowFilterPanel(state: any) {
      state.isDrawPanel = false;
      state.isFilterPanel = !state.isFilterPanel;
    },
    //加载动画显示与隐藏
    hiddenShowLoading(state: any, value: boolean) {
      state.isLoading = value;
    },
    //添加多边形查询坐标集合
    addPointsArr(state: any, value: []) {
      state.polygon = value;
    },
    //添加搜索后的影像数据
    addImageRecords(state: any, imageRecords: []) {
      state.imageRecords = imageRecords
    },
    //添加leaflet的图层对象到layerObjs中
    addLayerObjs(state: any, value: { key: string, val: {} }) {
      state.layerObjs[value.key] = value.val;
    },
    removeLayerObjs(state: any, value: {}) {
      state.layerObjs = value;
    }
  },
  state: () => ({
    map: null,
    lng: '',
    lat: '',
    isShowResult: false, //搜索之后的影像结果展示面板
    isDrawPanel: false, //显示绘制面板
    isFilterPanel: false, //显示影像过滤条件面板
    isLoading: false,//执行查询后的加载按钮
    polygon: [],//多边形(矩形、缓冲区、shp\kml)查询坐标集合
    imageRecords: [],//影像查询结果
    layerObjs: {},//添加到leaflet中的图层对象 
  }),
  getters: {
    geometryQueryParms(state: any) {
      const polygonObj = { type: "Polygon", coordinates: state.polygon }
      return JSON.stringify(polygonObj)
    }
  }
}