import { LayerObjs, JsonLayerObjs } from "@/views/search/components/typing";
import type { Map, Polygon, Polyline, Rectangle, TileLayer } from "leaflet";
import { ImageRecordItem } from "@/utils/formatData";
import { Commit } from "vuex";

interface MapState {
  [key: string]: any;
  lng: string;
  lat: string;
  area: string;
  isShowResult: boolean;
  isDrawPanel: boolean;
  isFilterPanel: boolean;
  polygon: [number, number][];
  imageRecords: ImageRecordItem[];
  checkedImageKeys: string[];
  layerObjs: LayerObjs;
  drawLayerObjs: Array<Polygon | Polyline | Rectangle | any>;
  jsonLayerObjs: JsonLayerObjs;
  satelliteId: string[] | string | null;
  dateRange: string[] | null;
  cloudPercent: number;
  imageTotal: number;
  currentPage: number;
  pageSize: number;
  baseMap: "vector" | "street";
  isBingMapLabel: boolean;
}

interface RoiResultType {
  points: [number, number][];
  drawLayerObjsNew: Array<Polygon | Polyline | Rectangle | any>;
  area: string;
}

interface ImageResultType {
  formatImages: ImageRecordItem[];
  imageTotal: number;
  jsonLayerObjsNew: JsonLayerObjs;
  isShowResult: boolean;
}

export default {
  namespaced: true,
  actions: {
    //存储绘制结果
    addRoiResult(
      { commit }: { commit: Commit },
      { points, drawLayerObjsNew, area }: RoiResultType
    ) {
      commit("setArea", area); //存储感兴趣区域面积
      commit("addPointsArr", points); //存储感兴趣区域点集合，用于空间查询
      commit("addDrawLayerObj", drawLayerObjsNew); //存储感兴趣区域的图层信息
    },
    //存储搜索结果
    addImageResult(
      { commit }: any,
      { formatImages, imageTotal, jsonLayerObjsNew, isShowResult }: ImageResultType
    ) {
      commit("addImageRecords", formatImages); //更新影像存储结果
      commit("updateImageTotal", imageTotal); //更新影像总数
      commit("addJsonLayerObjs", jsonLayerObjsNew); //存储影像外边框数据
      commit("setShowResult", isShowResult); //显示查询结果面板
    },
  },
  mutations: {
    //更新感兴趣区域的面积
    setArea(state: any, value: string) {
      state.area = value;
    },
    //影像搜索结果面板显示与隐藏
    setShowResult(state: any, value: boolean) {
      state.isShowResult = value;
    },
    //感兴趣区域绘制面板显示与隐藏
    showDrawPanelOrNot(state: MapState, value: boolean) {
      state.isDrawPanel = value;
    },
    //过滤查询影像面板显示与隐藏
    showFilterPanelOrNot(state: MapState, value: boolean) {
      state.isFilterPanel = value;
    },
    //添加多边形查询坐标集合
    addPointsArr(state: MapState, value: []) {
      state.polygon = value;
    },
    //添加搜索后的影像数据
    addImageRecords(state: MapState, imageRecords: []) {
      state.imageRecords = imageRecords;
    },
    //添加leaflet的图层对象到layerObjs中
    addLayerObjs(
      state: MapState,
      value: { key: string; val: TileLayer | TileLayer.WMS }
    ) {
      state.layerObjs[value.key] = value.val;
    },
    removeLayerObjs(state: MapState, value: {}) {
      state.layerObjs = value;
    },
    //添加leaflet的绘制图层对象到drawLayerObj中,每次仅存一个手工绘制的多边形图层对象
    addDrawLayerObj(state: MapState, value: []) {
      state.drawLayerObjs = value;
    },
    //添加leaflet的轮廓图层对象到layerObjs中
    addJsonLayerObjs(state: MapState, value: {}) {
      state.jsonLayerObjs = value;
    },
    //更新影像列表选中状态
    updateCheckedImageKeys(state: MapState, value: []) {
      state.checkedImageKeys = value;
    },
    //更新卫星产品id
    updateSatelliteId(state: MapState, value: string[]) {
      state.satelliteId = value;
    },
    //更新日期范围
    updateRangeOfDate(state: MapState, value: string[] | null) {
      state.dateRange = value;
    },
    //更新云量
    updateCloudPercent(state: MapState, value: number) {
      state.cloudPercent = value;
    },
    //初始化查询
    initQuery(state: MapState) {
      state.currentPage = 1; //当前页
      state.pageSize = 10; //页面大小
      state.checkedImageKeys = []; //选中的key
      state.layerObjs = {}; //wms图层信息
      state.imageRecords = []; //清除影像搜索结果
      state.jsonLayerObjs = {}; //清空leaflet中的影像轮廓图层对象
      state.isShowResult = false; //关闭影像结果展示面板
      state.imageTotal = 0; //重置影像总数
    },
    //过滤查询初始化
    initFilterQuery(state: MapState) {
      state.checkedImageKeys = [];
      state.layerObjs = {};
      state.imageRecords = [];
      state.jsonLayerObjs = {};
      state.isShowResult = false;
      state.imageTotal = 0;
    },
    //页面更新初始化
    initPageQuery(state: MapState) {
      state.imageRecords = [];
      state.checkedImageKeys = [];
      state.layerObjs = {};
    },
    //更新影像总数
    updateImageTotal(state: MapState, value: number) {
      state.imageTotal = value;
    },
    //更新页码
    updatePage(state: MapState, value: number) {
      state.currentPage = value;
    },
    //更新分页大小
    updatePagesize(state: MapState, value: number) {
      state.pageSize = value;
    },
    //删除所有，重置
    deleteAll(state: MapState) {
      state.area = ""; //清空感兴趣区域面积
      state.drawLayerObjs = []; //清空存储绘制图形的图层信息
      state.polygon = []; //清除查询参数
      state.checkedImageKeys = []; //清除ResultsPanel.vue的数据选中状态
      state.imageRecords = []; //清除影像搜索结果
      state.layerObjs = {}; //清空leaflet中的影像wms图层对象
      state.jsonLayerObjs = {}; //清空leaflet中的影像轮廓图层对象
      state.isShowResult = false; //关闭影像结果展示面板
      state.satelliteId = []; //重置默认选中的卫星产品种类
      state.imageTotal = 0; //重置影像总数
      state.dateRange = []; //初始化日期范围
      state.cloudPercent = 100; //初始化云量
    },
    setBaseMap(state: MapState, value: "vector" | "street") {
      state.baseMap = value;
    },
    setBingMapLabel(state: MapState, value: boolean) {
      state.isBingMapLabel = value;
    },
  },

  state: (): MapState => ({
    baseMap: "vector",
    isBingMapLabel: false,
    lng: "", //右下角经度
    lat: "", //右下角纬度
    area: "", //绘制图形的面积
    isShowResult: false, //搜索之后的影像结果展示面板
    isDrawPanel: false, //显示绘制面板
    isFilterPanel: false, //显示影像过滤条件面板
    polygon: [], //多边形(矩形、缓冲区、shp\kml)查询坐标集合
    imageRecords: [], //影像查询结果
    checkedImageKeys: [], //手动选中的key值,初始值为全不选
    layerObjs: {}, //添加到leaflet中的影像瓦片对象
    drawLayerObjs: [], //添加到leaflet中的用于查询的polygon图层对象
    jsonLayerObjs: {}, //添加到leaflet中的影像轮廓图层对象
    satelliteId: [], //默认选中的卫星产品种类
    dateRange: [], //默认日期范围,如["2007-06-02", "2022-02-28"]
    cloudPercent: 100, //云量
    imageTotal: 0, //影像总数
    currentPage: 1, //默认当前页
    pageSize: 10, //默认分页大小
  }),
  getters: {
    satelliteIdsQuery(state: any) {
      if (state.satelliteId === null) return;
      let satelliteIdsType = typeof state.satelliteId;
      if (satelliteIdsType === "string" && state.satelliteId.length > 0) {
        let satelliteId = state.satelliteId.split("-")[2];
        return [satelliteId];
      } else if (state.satelliteId.length > 0) {
        let satelliteId: any[] = [];
        state.satelliteId.forEach((item: string) => {
          satelliteId.push(item.split("-")[2]);
        });
        return satelliteId;
      }
    },
    //搜索影像的请求参数
    geometryQueryParms(state: any, getters: any) {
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
        satelliteIds: getters.satelliteIdsQuery,
        startTime: state.dateRange ? state.dateRange[0] : "",
        endTime: state.dateRange ? state.dateRange[1] : "",
        cloudPercent: state.cloudPercent || 100,
      };
      return JSON.stringify(polygonObj);
    },
  },
};
