<template>
  <div class="region-ship">
    <!-- 区域检索 -->
    <div class="region-ship-date">
      <span>开始时间</span>
      <n-config-provider :locale="zhCN" :date-locale="dateZhCN">
        <n-date-picker
          v-model:value="startDateTime"
          type="datetime"
          :shortcuts="shortcuts"
        />
      </n-config-provider>
    </div>
    <div class="region-ship-date">
      <span>结束时间</span>
      <n-config-provider :locale="zhCN" :date-locale="dateZhCN">
        <n-date-picker v-model:value="endDateTime" type="datetime" />
      </n-config-provider>
    </div>
    <div class="region-ship-region">
      <span>绘制区域</span>
      <div class="region-ship-region-btns">
        <n-popover trigger="hover">
          <template #trigger>
            <n-button strong secondary @click="drawPolygon">
              <template #icon>
                <n-icon>
                  <Hexagon />
                </n-icon>
              </template>
            </n-button>
          </template>
          <span>绘制多边形</span>
        </n-popover>
        <n-popover trigger="hover">
          <template #trigger>
            <n-button strong secondary @click="drawRectangle">
              <template #icon>
                <n-icon>
                  <Rectangle />
                </n-icon>
              </template>
            </n-button>
          </template>
          <span>绘制矩形</span>
        </n-popover>
        <n-popover trigger="hover">
          <template #trigger>
            <n-upload
              :on-change="handleFileSelect"
              accept=".zip, .kml"
              :max="1"
              :file-list="[]"
            >
              <n-button strong secondary>
                <template #icon>
                  <n-icon>
                    <CloudUpload />
                  </n-icon>
                </template>
              </n-button>
            </n-upload>
          </template>
          <span>上传kml或shp（shp需压缩成zip之后上传）</span>
        </n-popover>
      </div>
    </div>
    <div class="filter-footer">
      <n-button :disabled="!hasShip && !drawLayer.length" @click="resetAll">
        清空数据
      </n-button>
      <n-button
        type="info"
        :disabled="!pointsArr.length || loading"
        color="#00bfbf"
        @click="regionSearch"
      >
        查询船舶
      </n-button>
    </div>
  </div>

  <!-- 数据加载提示modal -->
  <n-spin :show="loading" :size="48">
    <div></div>
    <template #description>
      数据{{ mode === "add" ? "加载" : "删除" }}中,请稍后...
    </template>
  </n-spin>
</template>

<script lang="ts" setup>
import { computed, onMounted, reactive, ref, toRaw } from "vue";
import { useStore } from "vuex";
import {
  NIcon,
  NModal,
  NCard,
  NSpin,
  NConfigProvider,
  NDatePicker,
  NButton,
  NPopover,
  NUpload,
  zhCN,
  dateZhCN,
} from "naive-ui";
import type { UploadFileInfo } from "naive-ui";
import { Hexagon, Rectangle, CloudUpload } from "@vicons/tabler";
import { getRegionShipApi } from "@/api/ais";
import { addAisShip } from "@/utils/aisUtils";
import { sleep } from "@/utils/asyncUtils";
import movingShipImgPath from "@/assets/img/ship-direction70.png";
import shipImgPath from "@/assets/img/ship-no-direction.png";
import { ShipListType, MarkOptionsType } from "./typing";
import mapUtils from "@/utils/mapUtils";
import type { Polygon, Polyline, Circle, Marker } from "leaflet";
import { useMarkerCanvas } from "@/hooks/useMapUtils";
import moment from "moment";
import pakoUtil from "@/utils/pakoUtil";

const store = useStore();
const { hasShip, mode, loading, initMarkersCanvas, deleteAllShip } = useMarkerCanvas();
const map = computed(() => store.state.mapOptions.map);
let totalShip: number = 0; //当前船舶总数
let drawLayer = ref<Array<Polygon | Polyline | Circle>>([]); //手工绘制图层
let pointsArr = ref<Array<[number, number]>>([]); // 绘制的点
const startDateTime = ref(Date.now() - 1 * 24 * 60 * 60 * 1000);
const endDateTime = ref(Date.now());
const shipStyleOptions: MarkOptionsType = {
  iconUrls: { movingShipImgPath, shipImgPath },
  iconSize: [12, 12],
  iconAnchor: [6, 6],
};
const shortcuts = reactive({
  一周前: () => new Date().getTime() - 7 * 24 * 60 * 60 * 1000,
  三天前: () => new Date().getTime() - 3 * 24 * 60 * 60 * 1000,
  昨天: () => new Date().getTime() - 24 * 60 * 60 * 1000,
});

// 开始时间禁用
const getDiffDay = () => {
  let diffDay = (endDateTime.value - startDateTime.value) / (24 * 60 * 60 * 1000);
  return diffDay;
};
// 绘制多边形
const drawPolygon = async () => {
  window.$message.info("单击开始绘制，双击结束绘制");
  clearDrawLayers();
  let { points, drawLayerObjsNew, area } = await mapUtils.drawPolygon(toRaw(map.value)); //绘制图形
  drawLayer.value = drawLayerObjsNew;
  pointsArr.value = points;
  checkAreaValide(area);
};

//绘制矩形
const drawRectangle = async () => {
  window.$message.info("点击拖拽完成矩形绘制");
  clearDrawLayers();
  let { points, drawLayerObjsNew, area } = await mapUtils.drawRectangle(toRaw(map.value));
  drawLayer.value = drawLayerObjsNew;
  pointsArr.value = points;
  checkAreaValide(area);
};

//导入kml或shp
const handleFileSelect = async (data: { fileList: UploadFileInfo[] }) => {
  let file = data.fileList[0].file;
  let res = null;
  if (file) {
    let fileFormat = file.name.split(".")[1];
    clearDrawLayers();
    if (fileFormat === "kml") {
      res = await mapUtils.addKml(file, toRaw(map.value));
      res.points = res.points[0];
    } else if (fileFormat === "zip") {
      res = await mapUtils.addShapefile(file, toRaw(map.value));
    }
    let { points, drawLayerObjsNew, area } = res;
    drawLayer.value = drawLayerObjsNew;
    pointsArr.value = points;
    checkAreaValide(area);
  }
};

// 区域查询
const regionSearch = async () => {
  if (!startDateTime.value || !endDateTime.value) {
    window.$message.warning("请选择日期后开始");
    return;
  }
  let diffDay = getDiffDay();
  if (diffDay > 7 || diffDay < 0) {
    window.$message.warning("只能选择七天以内日期");
    return;
  }
  await deleteAllShip();
  mode.value = "add";
  loading.value = true;
  await sleep(60);
  let geom = JSON.stringify({
    type: "Polygon",
    coordinates: [pointsArr.value],
  });
  let startDate = moment(startDateTime.value).format("YYYY-MM-DD HH:mm:ss");
  let endDate = moment(endDateTime.value).format("YYYY-MM-DD HH:mm:ss");
  let {
    data: { status, info },
  } = await getRegionShipApi({
    geom,
    startDate,
    endDate,
  });

  console.log(info);
  console.log(JSON.parse(pakoUtil.unzip(info)));
  loading.value = false;
  if (status) {
    window.$message.success("查询成功");
    let unzipInfo = JSON.parse(pakoUtil.unzip(info));
    addShip(unzipInfo, shipStyleOptions);
    mapUtils.fitToBounds(pointsArr.value, toRaw(map.value));
    loading.value = false;
  }
};

// 重置所有船舶
const resetAll = async () => {
  // 删除所有多边形
  clearDrawLayers();
  // 删除所有船舶
  await deleteAllShip();
};

// 删除所有绘制图层
const clearDrawLayers = () => {
  drawLayer.value.forEach((e) => e.remove());
  drawLayer.value = [];
  pointsArr.value = [];
};

function checkAreaValide(area: number): boolean {
  // 最大面积500万平方公里
  const maxArea = 500 * 10000 * 1000 * 1000;
  if (area > maxArea) {
    let areaStr = (area / (10000 * 1000 * 1000)).toFixed(1);
    let message =
      "面积最大支持500万平方公里，当前面积" + areaStr + "万平方公里，请重新绘制";
    window.$message.warning(message, {
      closable: true,
      duration: 5000,
    });
    pointsArr.value = [];
    setTimeout(() => {
      clearDrawLayers();
    }, 500);
    return false;
  }
  return true;
}

//加载所有船舶
function addShip(shipList: ShipListType[], options: MarkOptionsType) {
  if (shipList.length < 1) {
    window.$message.warning("没有船舶数据");
    return;
  }
  let newAisShipLayer = initMarkersCanvas();
  const markersNew = addAisShip(toRaw(map.value), shipList, newAisShipLayer, options);
  totalShip = markersNew?.length;
  store.commit("aisOptions/setAisShipLayer", newAisShipLayer);
  store.commit("aisOptions/setHasShip", true);
  store.commit("aisOptions/setMarkers", markersNew);
  store.commit("aisOptions/setTotalShip", totalShip);
}
</script>

<style lang="scss" scoped>
.region-ship {
  width: calc(100% - 40px);
  padding: 20px 20px 10px;
  background-color: #fff;
  color: #555;
  .region-ship-date {
    display: flex;
    align-items: center;
    padding-bottom: 16px;
    .n-config-provider {
      flex: 1;
      margin-left: 8px;
    }
  }
  .region-ship-region {
    display: flex;
    align-items: center;
    padding-bottom: 16px;
    &-btns {
      display: flex;
      align-items: center;
      margin-left: 12px;
      .n-upload {
        display: flex;
      }
      .n-button {
        margin-right: 5px;
        color: #555;
      }
    }
  }
  .filter-footer {
    display: flex;
    justify-content: space-around;
    align-items: center;
    background-color: #fff;
    padding: 10px 40px;
  }
  .all-ship,
  .region-ship,
  .reset-all {
    display: flex;
    align-items: center;
    justify-content: center;
    color: #465a3e;
    padding: 6px 0;
    width: 100%;
    cursor: pointer;
    span {
      margin-left: 2px;
    }
    &:hover {
      background-color: #00bfbf15;
    }
  }
  .active-delete {
    pointer-events: auto;
    color: #333;
  }
  .no-active-delete {
    pointer-events: none;
    color: #bbb;
  }
  .active {
    color: #2770d4;
  }
}
.date-content {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  .date-select {
    .date-select-title {
      display: block;
      margin-bottom: 8px;
      font-weight: 700;
    }
  }
  .footer-btns {
    display: flex;
    justify-content: flex-end;
    .n-button {
      margin-left: 10px;
    }
  }
}
:deep(.n-spin-body) {
  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background-color: rgba($color: #000000, $alpha: 0.4);
  transform: none;
  .n-spin-description {
    color: #fff;
    font-size: 16px;
  }
}
</style>
