<template>
  <div class="track-panel">
    <div class="track-content">
      <div class="ship-mmsi">
        <span class="ship-mmsi-title">MMSI</span>
        <div>
          <n-dropdown
            :show="showDropdown"
            @select="selectItem"
            :options="options"
            placement="bottom-start"
            class="track-n-dropdown"
            key-field="mmsi"
            :on-clickoutside="clickoutside"
          >
            <n-input
              type="text"
              v-model:value="mmsi"
              placeholder="输入船舶MMSI编号"
              clearable
              @input="inputMMSI"
              @focus="inputMMSI(mmsi)"
            >
              <template #prefix>
                <n-icon>
                  <Search />
                </n-icon>
              </template>
            </n-input>
          </n-dropdown>
        </div>
      </div>
      <div class="track-date">
        <span class="ship-mmsi-date">日期范围</span>
        <div>
          <n-config-provider :locale="zhCN" :date-locale="dateZhCN">
            <n-date-picker
              v-model:value="dateRange"
              type="daterange"
              :shortcuts="rangeShortcuts"
              clearable
            />
          </n-config-provider>
        </div>
      </div>
    </div>
    <div class="filter-footer">
      <n-button @click="removeTrack" :disabled="!hasTrack">删除</n-button>
      <n-button
        type="info"
        color="#00bfbf"
        @click="updateQuery"
        :loading="loading"
        :disabled="loading"
      >
        查询
      </n-button>
    </div>
  </div>
  <!-- ais船舶速度图 -->
  <speed-curve class="speed-curve" :speedData="speedData" v-if="isShowSpeedCurve" />
</template>

<script lang="ts" setup>
import { ref, reactive, h, onBeforeUnmount, onMounted } from "vue";
import { getSingleShipTrack, getMMSI } from "@/api/ais";
import mapUtils from "@/utils/mapUtils.js";
import { Search } from "@vicons/ionicons5";
import startImgPath from "@/assets/img/start.png";
import endImgPath from "@/assets/img/end.png";
import circleImgPath from "@/assets/img/circle16.png";
import { Polyline, Marker, Map, LayerGroup } from "leaflet";
import bus from "@/utils/bus";
import moment from "moment";
import SpeedCurve from "@/views/ais/components/SpeedCurve.vue";
import {
  NInput,
  NDropdown,
  NConfigProvider,
  NDatePicker,
  NButton,
  zhCN,
  dateZhCN,
  NIcon,
} from "naive-ui";
import { sleep } from "@/utils/asyncUtils";
import { Shortcuts } from "naive-ui/lib/date-picker/src/interface";
import type { Component } from "vue";
import { Ship as ShipIcon } from "@vicons/fa";
import L from "leaflet";
import { useMarkerCanvas } from "@/hooks/useMapUtils";
import { drawCanvasCustomMark } from "@/utils/aisUtils";
import { useStore } from "vuex";

const store = useStore();
const { initMarkersCanvas, deleteAllShip } = useMarkerCanvas();

interface Ship {
  id: string;
  label: string;
  mmsi: string;
  imo: string;
  shipName: string;
  callSign: string;
  shipType: number;
  length: number;
  width: number;
  draught: number;
  eta: string;
  destination: string;
  timestamp: string;
  createTime: string;
  icon: any;
}

export interface TrackNodesItem {
  timestamp: string;
  latitude: number;
  longitude: number;
  distanceFromStartingPoint: string;
  mmsi: string;
  shipName: string;
  shipSpeed: number;
  trackDirection: number;
}
interface MarkOptionsType {
  imgPath?: string;
  iconSize?: [number, number];
  iconAnchor?: [number, number];
}
interface ParamsType {
  mmsi: string;
  startDate: string;
  endDate: string;
}

const renderIcon = (icon: Component) => {
  return () => {
    return h(NIcon, null, {
      default: () => h(icon),
    });
  };
};

//船舶类型可选列表
const dateRange = ref<[number, number]>([
  Date.now() - 30 * 24 * 60 * 60 * 1000,
  Date.now(),
]); //默认日期范围，时间戳
const rangeShortcuts = reactive({
  一年: () => {
    const cur = new Date().getTime();
    return [cur - 365 * 24 * 60 * 60 * 1000, cur] as const;
  },
  一月: () => {
    const cur = new Date().getTime();
    return [cur - 30 * 24 * 60 * 60 * 1000, cur] as const;
  },
  一周: () => {
    const cur = new Date().getTime();
    return [cur - 7 * 24 * 60 * 60 * 1000, cur] as const;
  },
}) as unknown as Shortcuts;
const mmsi = ref<string>(""); //mmsi
const loading = ref<boolean>(false); //加载状态
const hasTrack = ref<boolean>(false); //轨迹显示状态
const isShowSpeedCurve = ref<boolean>(false); //轨迹显示状态
const speedData = ref<Array<number[]>>([]); //轨迹显示状态
let trackLayer: Array<Polyline | Marker | any> = []; //轨迹图层
let timeout: NodeJS.Timeout;

const showDropdown = ref<boolean>(false);
const options = ref<Ship[]>([]);
const selectItem = async (value: string) => {
  mmsi.value = value;
  showDropdown.value = false;
  options.value = [];
  await updateQuery();
};

const clickoutside = () => {
  showDropdown.value = false;
  options.value = [];
};

const inputMMSI = (value: any) => {
  if (!value.trim()) {
    timeout && clearTimeout(timeout);
    showDropdown.value = false;
    options.value = [];
    return;
  }
  options.value = [];
  timeout && clearTimeout(timeout);
  timeout = setTimeout(async () => {
    let { success, info } = await getMMSI(value);
    if (success) {
      info.forEach((e: Ship) => {
        e.label = `${e.shipName}, mmsi:${e.mmsi}, imo:${e.imo}`;
        e.icon = renderIcon(ShipIcon);
      });
      options.value = info;
      if (info.length > 0) {
        showDropdown.value = true;
      }
    }
  }, 300);
};

//更新过滤查询结果
const updateQuery = async () => {
  if (mmsi.value.trim() === "") {
    window.$message.warning("请输入MMSI编号之后开始！");
    return;
  }
  if (hasTrack.value) {
    removeTrack();
  }
  loading.value = true;
  const params: ParamsType = {
    mmsi: mmsi.value.trim(),
    startDate: moment(dateRange.value[0]).format("YYYY-MM-DD HH:mm:ss"),
    endDate: moment(dateRange.value[1]).format("YYYY-MM-DD HH:mm:ss"),
  };
  const data: any = await getShipTrackList(params);
  if (data.length === 0) {
    window.$message.info("无轨迹数据，请核对SSMI编号和时间区间！");
    loading.value = false;
    return;
  }
  bus.$emit("closePanel");
  let trackNodes = handleTrackNodes(data);
  await addTrack(trackNodes);
  isShowSpeedCurve.value = true;
  hasTrack.value = true;
  await sleep(500);
  loading.value = false;
};

//删除轨迹线
const removeTrack = (isDestroy?: boolean) => {
  isShowSpeedCurve.value = false;
  if (!hasTrack.value) return;
  trackLayer.forEach((layer) => {
    layer.remove();
  });
  trackLayer = [];
  // 避免不刷新导致的删除异常
  if (isDestroy) {
    window.map!.setView([23.024, 114.506], 4);
  } else {
    const currentZoom = window.map!.getZoom();
    if (currentZoom > 4) {
      window.map!.setView(window.map!.getCenter(), currentZoom - 1);
    } else {
      window.map!.setView(window.map!.getCenter(), currentZoom + 1);
    }
  }
  deleteAllShip();
  hasTrack.value = false;
};

//绘制轨迹线
async function addTrack(trackNodes: TrackNodesItem[]) {
  const _map = window.map as Map;
  let pointsArr: Array<[number, number]> = [];
  trackNodes.forEach((item) => {
    pointsArr.push([item.latitude, item.longitude]);
  });
  //step1,绘制基础路线
  let polylineLayer = await mapUtils.drawPolyline(_map, pointsArr, {
    color: "#5298ff",
    weight: 3,
  });
  trackLayer.push(polylineLayer);
  //step2,基础路线加箭头
  let polylineDecoratorLayer = await mapUtils.drawPolylineDecorator(_map, polylineLayer);
  // trackLayer.push(polylineDecoratorLayer);
  //step3,画节点和其标注
  const sumNodes = trackNodes.length;
  const layerGroup = L.featureGroup().addTo(window.map as Map);
  trackLayer.push(layerGroup);
  layerGroup.addLayer(polylineDecoratorLayer);

  // 绘制节点，绑定bindTooltip
  window.aisShipLayer = initMarkersCanvas(window.map as Map);
  window.markers = drawCanvasCustomMark(trackNodes, window.aisShipLayer, {
    imgPath: circleImgPath,
  });
  const element = document.querySelector(".leaflet-markers-canvas-layer");
  element?.setAttribute("style", "z-index: 3");
  store.commit("aisOptions/setHasShip", true);

  for (let i = 0; i < sumNodes; i++) {
    // 绘制碰撞检测的文本标注
    drawTextMarkerByCanvas(layerGroup, trackNodes[i]);

    if (i === 0) {
      //起点
      const startLayerOptions: MarkOptionsType = {
        imgPath: startImgPath,
        iconSize: [30, 30],
        iconAnchor: [15, 30],
      };
      let startMarkLayer = await mapUtils.drawCustomMark(
        trackNodes[i],
        _map,
        startLayerOptions
      );
      trackLayer.push(startMarkLayer);
    } else if (i === sumNodes - 1) {
      //终点
      const endLayerOptions: MarkOptionsType = {
        imgPath: endImgPath,
        iconSize: [30, 30],
        iconAnchor: [15, 30],
      };
      let endMarkLayer = await mapUtils.drawCustomMark(
        trackNodes[i],
        _map,
        endLayerOptions
      );
      trackLayer.push(endMarkLayer);
    }
  }
}

function drawTextMarkerByCanvas(layerGroup: LayerGroup, node: any) {
  const latlng = L.latLng(node.latitude, node.longitude);
  const marker = L.circleMarker(latlng, {
    radius: 0,
    opacity: 0,
    text: node.timestamp.toString(),
    textStyle: {
      stroke: true,
      strokeColor: "#4c4c4c",
      color: "#fff",
      font: "14px Arial",
      offsetX: 10,
      offsetY: 10,
    },
  });
  layerGroup.addLayer(marker);
}

//请求轨迹数据
async function getShipTrackList(params: ParamsType) {
  return new Promise((resolve) => {
    const getShipListPromise = getSingleShipTrack(params);
    getShipListPromise
      .then((res) => {
        if (!res || res.data.status !== true) {
          loading.value = false;
          return;
        }
        resolve(res.data.info);
      })
      .catch((e) => {
        loading.value = false;
        console.log(e);
      });
  });
}

// 处理轨迹节点数据，获取船舶的时间、航速数据，增加距离起点距离(海里)
function handleTrackNodes(data: any[]): TrackNodesItem[] {
  let trackNodesArr: TrackNodesItem[] = [];
  speedData.value = [];
  for (let i = 0; i < data.length; i++) {
    let e = data[i];
    if (e.timestamp && e.shipSpeed) {
      let timestamp = moment(e.timestamp, "YYYY-MM-DD HH-mm-ss").valueOf();
      speedData.value.push([timestamp, e.shipSpeed, e.latitude, e.longitude]);
    }
    if (!e.latitude || !e.longitude) continue;
    if (i === 0) {
      e.distanceFromStartingPoint = "0.0海里";
    } else {
      let distanceMeter = mapUtils.getFlatternDistance(
        data[0].latitude,
        data[0].longitude,
        e.latitude,
        e.longitude
      );
      let nauticalMile = (distanceMeter / 1000) * 0.53996 || 0;
      e.distanceFromStartingPoint = nauticalMile.toFixed(2) + "海里";
    }
    trackNodesArr.push(e);
  }
  return trackNodesArr;
}

onBeforeUnmount(() => {
  const element = document.querySelector(".leaflet-markers-canvas-layer");
  element?.setAttribute("style", "z-index: 1000");
});
</script>

<style lang="scss" scoped>
.track-content {
  background-color: #fff;
  padding: 0px 15px;
  color: #333;
  .ship-mmsi,
  .track-date {
    height: 70px;
    padding: 15px 10px 0 0;
    .ship-mmsi-title,
    .ship-mmsi-date {
      display: block;
      margin-bottom: 8px;
      font-weight: 700;
    }
  }
}
.filter-footer {
  display: flex;
  justify-content: space-around;
  align-items: center;
  background-color: #fff;
  height: 48px;
  padding: 10px 60px;
  .n-button {
    width: 84px;
  }
}
.speed-curve {
  position: fixed;
  top: 10px;
  right: 10px;
}
</style>

<style lang="scss">
.track-n-dropdown {
  width: 336px;
  max-height: calc(100vh - 230px);
  overflow-y: auto;

  .n-dropdown-option {
    width: calc(100% - 12px) !important;
    overflow: hidden;
    .n-dropdown-option-body {
      width: 100%;
      .n-dropdown-option-body__prefix--show-icon {
        min-width: 36px;
      }
    }
  }
}
</style>
