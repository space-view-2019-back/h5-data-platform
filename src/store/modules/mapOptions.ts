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
      state.map = value;
    },
    //更新感兴趣区域的面积
    setArea(state: any, value: string) {
      state.area = value;
    },
    //影像搜索结果面板显示与隐藏
    toggleShowResult(state: any, value: boolean) {
      if (value !== undefined) {
        state.isShowResult = value;
      } else {
        state.isShowResult = !state.isShowResult;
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
    //添加多边形查询坐标集合
    addPointsArr(state: any, value: []) {
      state.polygon = value;
    },
    //添加搜索后的影像数据,并设置不过滤,设置全部不选,清空删掉的image图层轮廓对象
    addImageRecords(state: any, imageRecords: []) {
      state.imageRecords = imageRecords;
      state.isFilterImageRecords = false;
    },
    //添加leaflet的图层对象到layerObjs中
    addLayerObjs(state: any, value: { key: string; val: {} }) {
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
    addJsonLayerObjs(state: any, value: {}) {
      state.jsonLayerObjs = value;
    },
    //过滤影像搜索结果
    filterImageRecords(
      state: any,
      value: {
        productType: string[];
        dateRange: number[];
        cloudCover: number;
        satelliteAzimuth: number;
        satelliteElevation: number;
      }
    ) {
      interface Image {
        satelliteEnName: string;
        date: string;
        cloudPercent: number;
        satelliteAzimuth: number;
        satelliteElevation: number;
      }
      let updateImageRecords = state.imageRecords.filter((image: Image) => {
        let filterProductType = value.productType.includes(
          image.satelliteEnName
        );
        let date = new Date(image.date).getTime();
        let filterDateRange =
          date >= value.dateRange[0] && date <= value.dateRange[1];
        let filterCloudCover = image.cloudPercent <= value.cloudCover;
        let filtersatelliteAzimuth =
          image.satelliteAzimuth <= value.satelliteAzimuth;
        let filtersatelliteElevation =
          image.satelliteElevation <= value.satelliteElevation;
        return (
          filterProductType &&
          filterDateRange &&
          filterCloudCover &&
          filtersatelliteAzimuth &&
          filtersatelliteElevation
        );
      });
      state.imageRecordsByFilter = updateImageRecords;
      state.isFilterImageRecords = true;
      //循环过滤后的数据，去掉checkedImageKeys中被过滤掉的数据
      let newCheckedImageKeys = [];
      for (let i = 0; i < state.imageRecordsByFilter.length; i++) {
        if (
          state.checkedImageKeys.includes(state.imageRecordsByFilter[i].key)
        ) {
          newCheckedImageKeys.push(state.imageRecordsByFilter[i].key);
        }
      }
      state.checkedImageKeys = newCheckedImageKeys;
    },
    //更新影像列表选中状态
    updateCheckedImageKeys(state: any, value: []) {
      state.checkedImageKeys = value;
    },
    //更新删掉之后的image图层轮廓对象
    updateJsonLayerObjsByFilter(state: any, value: []) {
      state.jsonLayerObjsByFilter = value;
    },
    //更新卫星产品id
    updateSatelliteId(state: any, value: string) {
      state.satelliteId = value;
    },
    //更新日期范围
    updateRangeOfDate(state: any, value: string[] | null) {
      state.dateRange = value;
    },
    //更新云量
    updateCloudPercent(state: any, value: number) {
      state.cloudPercent = value;
    },
    //初始化查询
    initQuery(state: any) {
      state.currentPage = 1;
      state.pageSize = 10;
      state.checkedImageKeys = [];
      state.layerObjs = {};
      state.jsonLayerObjsByFilter = {};
    },
    //页面更新初始化
    initPageQuery(state: any) {
      state.checkedImageKeys = [];
      state.layerObjs = {};
      state.jsonLayerObjsByFilter = {};
    },
    //更新影像总数
    updateImageTotal(state: any, value: string) {
      state.imageTotal = value;
    },
    //更新页码
    updatePage(state: any, value: string) {
      state.currentPage = value;
    },
    //更新分页大小
    updatePagesize(state: any, value: string) {
      state.pageSize = value;
    },
    //删除所有，重置
    deleteAll(state: any) {
      state.area = ""; //清空感兴趣区域面积
      state.drawLayerObjs = []; //清空存储绘制图形的图层信息
      state.polygon = []; //清除查询参数
      state.checkedImageKeys = []; //清除ResultsPanel.vue的数据选中状态
      state.imageRecords = []; //清除影像搜索结果
      state.isFilterImageRecords = false; //默认不显示过滤后的图层
      state.imageRecordsByFilter = []; //清空过滤后的影像查询结果
      state.layerObjs = {}; //清空leaflet中的影像图层对象
      state.jsonLayerObjs = {}; //清空leaflet中的影像轮廓图层对象
      state.jsonLayerObjsByFilter = {}; //清空上次删掉之后的影像图层轮廓对象
      state.isShowResult = false; //关闭影像结果展示面板
      state.satelliteId = "9"; //重置默认选中的卫星产品种类
      state.imageTotal = 0; //重置影像总数
      state.dateRange = []; //初始化日期范围
      state.cloudPercent = 100; //初始化云量
    },
  },
  state: () => ({
    map: null, //leaflet地图实例
    lng: "", //右下角经度
    lat: "", //右下角纬度
    area: "", //绘制图形的面积
    isShowResult: false, //搜索之后的影像结果展示面板
    isDrawPanel: false, //显示绘制面板
    isFilterPanel: false, //显示影像过滤条件面板
    polygon: [], //多边形(矩形、缓冲区、shp\kml)查询坐标集合
    imageRecords: [], //影像查询结果
    imageRecordsByFilter: [], //过滤后的影像查询结果
    isFilterImageRecords: false, //是否过滤影像查询结果
    checkedImageKeys: [], //手动选中的key值,初始值为全不选
    layerObjs: {}, //添加到leaflet中的影像瓦片对象
    drawLayerObjs: [], //添加到leaflet中的用于查询的polygon图层对象
    jsonLayerObjs: {}, //添加到leaflet中的影像轮廓图层对象
    jsonLayerObjsByFilter: {}, //只存储上次删掉之后的image图层轮廓对象
    satelliteId: "9", //默认选中的卫星产品种类
    // dateRange: ["2007-06-02", "2022-02-28"], //默认日期范围
    dateRange: [], //默认日期范围
    cloudPercent: 100, //云量
    imageTotal: 0, //影像总数
    currentPage: 1, //默认当前页
    pageSize: 10, //默认分页大小
  }),
  getters: {
    //搜索影像的请求参数
    geometryQueryParms(state: any) {
      let geoJsonStr = "";
      if (state.polygon[0]) {
        if (isNaN(state.polygon[0][0])) {
          //多个多边形
          geoJsonStr = JSON.stringify({
            type: "Polygon",
            coordinates: state.polygon,
          });
        } else {
          //单个多边形
          geoJsonStr = JSON.stringify({
            type: "Polygon",
            coordinates: [state.polygon],
          });
        }
      }
      const polygonObj = {
        geoJson: geoJsonStr,
        page: {
          size: state.pageSize,
          current: state.currentPage,
        },
        satelliteId: state.satelliteId,
        startTime: state.dateRange ? state.dateRange[0] : "",
        endTime: state.dateRange ? state.dateRange[1] : "",
        cloudPercent: state.cloudPercent || 100,
      };
      return JSON.stringify(polygonObj);
    },
  },
};
