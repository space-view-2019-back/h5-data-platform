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
    },
    //添加leaflet的绘制图层对象到drawLayerObj中,每次仅存一个手工绘制的多边形图层对象
    addDrawLayerObj(state: any, value: []) {
      state.drawLayerObjs = value;
    },
    //添加leaflet的轮廓图层对象到layerObjs中
    addJsonLayerObjs(state: any, value: { key: string, val: {} }) {
      state.jsonLayerObjs[value.key] = value.val;
    },
    //过滤影像搜索结果
    filterImageRecords(state: any, value: { productType: string[], dateRange: Number[], cloudCover: Number, satelliteAzimuth: Number, satelliteElevation: Number }) {
      type imageType = { satelliteEnName: string, date: string, cloudPercent: Number, satelliteAzimuth: Number, satelliteElevation: Number }
      let updateImageRecords = state.imageRecords.filter((image: imageType) => {
        let filterProductType = value.productType.includes(image.satelliteEnName)
        let date = new Date(image.date).getTime()
        let filterDateRange = date >= value.dateRange[0] && date <= value.dateRange[1]
        let filterCloudCover = image.cloudPercent <= value.cloudCover
        let filtersatelliteAzimuth = image.satelliteAzimuth <= value.satelliteAzimuth
        let filtersatelliteElevation = image.satelliteElevation <= value.satelliteElevation
        return filterProductType && filterDateRange && filterCloudCover && filtersatelliteAzimuth && filtersatelliteElevation
      })
      state.imageRecordsByFilter = updateImageRecords
      state.isFilterImageRecords = true
      console.log(state.imageRecordsByFilter);
      //循环过滤后的数据，去掉checkedImageKeys中被过滤掉的数据
      let newCheckedImageKeys = []
      for (let i = 0; i < state.imageRecordsByFilter.length; i++) {
        if (state.checkedImageKeys.includes(state.imageRecordsByFilter[i].key)) {
          newCheckedImageKeys.push(state.imageRecordsByFilter[i].key)
        }
      }
      state.checkedImageKeys = newCheckedImageKeys
      console.log(state.checkedImageKeys);

    },
    //更新影像列表选中状态
    updateCheckedImageKeys(state: any, value: []) {
      state.checkedImageKeys = value
    }
  },
  state: () => ({
    map: null,//leaflet地图实例
    lng: '',//右下角经度
    lat: '',//右下角纬度
    isShowResult: false, //搜索之后的影像结果展示面板
    isDrawPanel: false, //显示绘制面板
    isFilterPanel: false, //显示影像过滤条件面板
    isLoading: false,//执行查询后的加载按钮
    polygon: [],//多边形(矩形、缓冲区、shp\kml)查询坐标集合
    imageRecords: [],//影像查询结果
    imageRecordsByFilter: [],//过滤后的影像查询结果
    isFilterImageRecords: false,//是否过滤影像查询结果
    checkedImageKeys: [],//手动选中的key值,初始值为全不选
    layerObjs: {},//添加到leaflet中的图层对象
    drawLayerObjs: [],//添加到leaflet中的绘制图层对象
    jsonLayerObjs: {},//添加到leaflet中的图层轮廓对象 
  }),
  getters: {
    geometryQueryParms(state: any) {
      const polygonObj = { type: "Polygon", coordinates: state.polygon }
      return JSON.stringify(polygonObj)
    }
  }
}