<template>
  <div class="track-panel">
    <div class="track-content">
      <div class="form-item">
        <span class="form-item-label">星座卫星</span>
        <n-select
          v-model:value="satelliteList"
          label-field="cnName"
          value-field="id"
          multiple
          max-tag-count="responsive"
          :options="satelliteOptions"
          clearable
        />
      </div>
      <div class="form-item">
        <span class="form-item-label">统计时间（天）</span>
        <n-config-provider :locale="zhCN" :date-locale="dateZhCN">
          <n-date-picker
            v-model:value="timestamp"
            type="date"
            :is-date-disabled="dateDisabled"
          />
        </n-config-provider>
      </div>
    </div>
    <div class="filter-footer">
      <n-button @click="deleteAll" :disabled="!hasShip && !hasTrack">删除</n-button>
      <n-button tertiary type="primary" @click="adjustDay(-1)">前一天</n-button>
      <n-button tertiary type="primary" @click="adjustDay(1)">后一天</n-button>
      <n-button type="info" color="#00bfbf" @click="updateQuery" :loading="loading">
        查询
      </n-button>
    </div>
  </div>
  <!-- ais船舶速度图 -->
  <div class="dialogs">
    <single-ship-details class="single-ship-table" :details="details" v-if="details" />
    <speed-curve class="speed-curve" :speedData="speedData" v-if="isShowSpeedCurve" />
  </div>

  <n-spin :show="loading" :size="48">
    <div></div>
    <template #description>
      数据{{ mode === "add" ? "加载" : "删除" }}中,请稍后...
    </template>
  </n-spin>
</template>

<script lang="ts" setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import {
  getSingleShipTrack,
  aisSatelliteApi,
  dayTotalApi,
  getSingleShip,
} from "@/api/ais";
import { useStore } from "vuex";
import mapUtils from "@/utils/mapUtils.js";
import { Search } from "@vicons/ionicons5";
import startImgPath from "@/assets/img/start.png";
import endImgPath from "@/assets/img/end.png";
import circleImgPath from "@/assets/img/circle.png";
import { Polyline, Marker, Map } from "leaflet";
import bus from "@/utils/bus";
import moment from "moment";
import SingleShipDetails from "@/views/ais/components/SingleShipDetails.vue";
import SpeedCurve from "@/views/ais/components/SpeedCurve.vue";
import {
  NConfigProvider,
  NDatePicker,
  NButton,
  zhCN,
  dateZhCN,
  NSelect,
  NSpin,
} from "naive-ui";
import { sleep } from "@/utils/asyncUtils";
import { useMarkerCanvas } from "@/hooks/useMapUtils";
import movingShipImgPath from "@/assets/img/ship-direction70.png";
import shipImgPath from "@/assets/img/ship-no-direction.png";
import { MarkOptionsType, ShipList } from "./typing";
import { addAisShipWithTrack } from "@/utils/aisUtils";
import pakoUtil from "@/utils/pakoUtil";

interface TrackNodesItem {
  timestamp: string;
  latitude: number;
  longitude: number;
  distanceFromStartingPoint: string;
  mmsi: string;
  shipName: string;
  shipSpeed: number;
  trackDirection: number;
}

interface ParamsType {
  mmsi: string;
  startDate: string;
  endDate: string;
}

const store = useStore();
// 星座卫星可选
const satelliteList = ref([]);
const satelliteOptions = ref([]);
// 获取卫星列表
async function getAisSatellite() {
  const { success, info } = await aisSatelliteApi();
  if (success) {
    satelliteList.value = info.map((e: any) => e.id);
    satelliteOptions.value = info;
  }
}
getAisSatellite();
// 时间
const timestamp = ref(Date.now());
// 调整天
const adjustDay = (day: number) => {
  let newTimestamp = timestamp.value + day * 1000 * 60 * 60 * 24;
  if (newTimestamp > Date.now()) {
    window.$message.warning("只能选过去的时间");
    return;
  } else {
    timestamp.value = newTimestamp;
  }
  updateQuery();
};

//船舶类型可选列表
const hasTrack = ref<boolean>(false); //轨迹显示状态
const isShowSpeedCurve = ref<boolean>(false); //轨迹显示状态
const speedData = ref<Array<number[]>>([]); //轨迹显示状态
const details = ref(null);
let trackLayer: Array<Polyline | Marker | any> = []; //轨迹图层

const { hasShip, mode, loading, initMarkersCanvas, deleteAllShip } = useMarkerCanvas();
// 禁用特定时间
const dateDisabled = (ts: number) => {
  return ts > Date.now();
};

const deleteAll = async () => {
  deleteAllShip();
  removeTrack();
  details.value = null;
};

//更新过滤查询结果
let aisDataList = [];
const updateQuery = async () => {
  await deleteAll();
  aisDataList = [];
  mode.value = "add";
  loading.value = true;
  bus.$emit("closePanel");
  await sleep(100);
  const res = await dayTotalApi({
    satelliteIds: satelliteList.value,
    startDate: moment(timestamp.value).startOf("day").format("YYYY-MM-DD HH:mm:ss"),
    endDate: moment(timestamp.value).endOf("day").format("YYYY-MM-DD HH:mm:ss"),
  });
  if (res?.data?.status) {
    const { aisData } = res.data.info;
    if (aisData) {
      aisDataList = JSON.parse(pakoUtil.unzip(aisData));
    }
  }
  const options: MarkOptionsType = {
    iconUrls: { movingShipImgPath, shipImgPath },
    timestamp: timestamp.value,
  };
  if (aisDataList.length === 0) {
    window.$message.info("查询成功，没有船舶数据");
    loading.value = false;
    return;
  }
  addShip(aisDataList as ShipList[], options);
  loading.value = false;
};

async function addTrackBefore(ship: ShipList & MarkOptionsType) {
  const params: ParamsType = {
    mmsi: ship.mmsi,
    startDate: moment(ship.timestamp).startOf("day").format("YYYY-MM-DD HH:mm:ss"),
    endDate: moment(ship.timestamp).endOf("day").format("YYYY-MM-DD HH:mm:ss"),
  };
  loading.value = true;
  const data: any = await getShipTrackList(params);
  if (data.length === 0) {
    window.$message.info("无轨迹数据");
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
}

//加载船只
function addShip(shipList: ShipList[], options: MarkOptionsType) {
  window.aisShipLayer = initMarkersCanvas(window.map as Map);
  window.markers = addAisShipWithTrack(shipList, window.aisShipLayer, options);
  let bounds = window.aisShipLayer.getBounds();
  window.map?.fitBounds(bounds, {
    maxZoom: 10,
    animate: true,
  });
  let totalShip = window.markers?.length;
  store.commit("aisOptions/setHasShip", true);
  store.commit("aisOptions/setTotalShip", totalShip);
  window.$message.success(`船舶查询成功`);
}

//删除轨迹线
const removeTrack = () => {
  isShowSpeedCurve.value = false;
  if (!hasTrack.value) return;
  trackLayer.forEach((layer) => {
    layer.remove();
  });
  trackLayer = [];
  hasTrack.value = false;
};

//绘制轨迹线
async function addTrack(trackNodes: TrackNodesItem[]) {
  removeTrack();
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
  trackLayer.push(polylineDecoratorLayer);
  //step3,画节点和其标注
  const sumNodes = trackNodes.length;
  for (let i = 0; i < sumNodes; i++) {
    let markerLayer = await mapUtils.drawCustomMark(trackNodes[i], _map, {
      imgPath: circleImgPath,
    });
    let textLayer = await mapUtils.drawTextMarker(
      _map,
      trackNodes[i].timestamp,
      trackNodes[i].latitude,
      trackNodes[i].longitude
    );
    trackLayer.push(markerLayer, textLayer);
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

// 获取船只详情
function getShipDetails(mmsi: string) {
  details.value = null;
  if (!mmsi) return;
  getSingleShip({ mmsi }).then((res) => {
    if (res && res.status) {
      details.value = res?.info;
    }
  });
}

onMounted(() => {
  bus.$on("addTrack", (ship: any) => {
    addTrackBefore(ship);
    getShipDetails(ship?.mmsi);
  }); //画矩形时清除mousemove之后，完成绘制后再激活mousemove
});
onBeforeUnmount(() => {
  bus.$off("addTrack");
});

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
</script>

<style lang="scss" scoped>
.track-content {
  background-color: #fff;
  padding: 0px 15px;
  color: #333;
  .form-item {
    height: 70px;
    padding: 15px 10px 0 0;
    .form-item-label {
      display: block;
      margin-bottom: 8px;
      font-weight: 700;
    }
    .form-item-date-pick {
      display: flex;
      justify-content: space-between;
      .n-button {
        margin-left: 4px;
      }
    }
  }
}
.filter-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fff;
  height: 48px;
  padding: 10px 20px;
}
.dialogs {
  position: fixed;
  top: 10px;
  right: 10px;
  display: flex;
  flex-direction: column;
  width: 540px;
  .single-ship-table {
    height: 270px;
    width: 540px;
    overflow: hidden;
    margin-bottom: 10px;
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
