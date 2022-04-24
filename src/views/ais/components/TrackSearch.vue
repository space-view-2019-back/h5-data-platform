<template>
  <div class="track-panel">
    <div class="track-content">
      <div class="ship-mmsi">
        <span class="ship-mmsi-title">MMSI</span>
        <div>
          <n-input
            type="text"
            v-model:value="mmsi"
            placeholder="输入船舶MMSI编号"
            clearable
          >
            <template #prefix>
              <n-icon>
                <Search />
              </n-icon>
            </template>
          </n-input>
        </div>
      </div>
      <div class="track-date">
        <span class="ship-mmsi-date">日期范围</span>
        <div>
          <n-config-provider :locale="zhCN" :date-locale="dateZhCN">
            <n-date-picker
              v-model:value="dateRange"
              type="daterange"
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
        :disabled="loading"
        >查询</n-button
      >
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, toRaw, ref } from "vue";
import { getSingleShipTrack } from "@/api/ais";
import { useStore } from "vuex";
import mapUtils from "@/utils/mapUtils.js";
import { Search } from "@vicons/ionicons5";
import { sleep } from "@/utils/asyncUtils";
import startImgPath from "@/assets/img/start.png";
import endImgPath from "@/assets/img/end.png";
import circleImgPath from "@/assets/img/circle.png";
import { Polyline, Marker } from "leaflet";
import bus from "@/utils/bus";

import {
  NInput,
  NConfigProvider,
  NDatePicker,
  NButton,
  zhCN,
  dateZhCN,
  NIcon,
} from "naive-ui";

interface TrackNodesItem {
  timestamp: string;
  latitude: number | undefined;
  longitude: number | undefined;
}
interface MarkOptionsType {
  imgPath?: string;
  iconSize?: [number, number];
  iconAnchor?: [number, number];
}
interface ParamsType {
  mmsi: string;
  startDate: number;
  endDate: number;
}
const store = useStore();
const map = computed(() => store.state.mapOptions.map);
//船舶类型可选列表
const dateRange = ref<[number, number]>([1183135260000, Date.now()]); //默认日期范围，时间戳
const mmsi = ref<string>(""); //mmsi
const loading = ref<boolean>(false); //加载状态
const hasTrack = ref<boolean>(false); //轨迹显示状态
let trackNodes: TrackNodesItem[] = []; //轨迹数据
let trackLayer: Array<Polyline | Marker | any> = []; //轨迹图层

//更新过滤查询结果
const updateQuery = async () => {
  loading.value = true;
  if (mmsi.value.trim() === "") {
    window.$message.warning("请输入MMSI编号之后开始！");
    return;
  }
  if (hasTrack.value) {
    removeTrack();
  }
  const params: ParamsType = {
    mmsi: mmsi.value.trim(),
    startDate: dateRange.value[0],
    endDate: dateRange.value[1],
  };
  console.log(params);
  const data: any = await getShipTrackList(params);
  console.log(data);
  if (data.length === 0) {
    window.$message.info("无轨迹数据，请核对SSMI编号和时间区间！");
    loading.value = false;
    return;
  }
  bus.$emit("closePanel", "track");
  trackNodes = data;
  await sleep(100);
  addTrack();
  hasTrack.value = true;
  loading.value = false;
};

//删除轨迹线
const removeTrack = () => {
  if (!hasTrack.value) return;
  trackLayer.forEach((layer) => {
    layer.remove();
  });
  trackLayer = [];
  hasTrack.value = false;
};

//绘制轨迹线
async function addTrack() {
  const _map = toRaw(map.value);
  console.log(trackNodes);
  let pointsArr: Array<[number | undefined, number | undefined]> = [];
  trackNodes.forEach((item) => {
    pointsArr.push([item.latitude, item.longitude]);
  });
  //step1,绘制基础路线
  let polylineLayer = await mapUtils.drawPolyline(_map, pointsArr, {
    color: "#5298ff",
    weight: 5,
  });
  trackLayer.push(polylineLayer);
  //step2,基础路线加箭头
  let polylineDecoratorLayer = await mapUtils.drawPolylineDecorator(
    _map,
    polylineLayer
  );
  trackLayer.push(polylineDecoratorLayer);
  //step3,画节点和其标注
  const sumNodes = trackNodes.length;
  for (let i = 0; i < sumNodes; i++) {
    if (!trackNodes[i].longitude || !trackNodes[i].latitude) continue;
    let markerLayer = await mapUtils.drawCustomMark(
      trackNodes[i].longitude,
      trackNodes[i].latitude,
      _map,
      { imgPath: circleImgPath }
    );
    let textLayer = await mapUtils.drawTextMarker(
      _map,
      trackNodes[i].timestamp,
      trackNodes[i].latitude as number,
      trackNodes[i].longitude as number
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
        trackNodes[i].longitude,
        trackNodes[i].latitude,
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
        trackNodes[i].longitude,
        trackNodes[i].latitude,
        _map,
        endLayerOptions
      );
      trackLayer.push(endMarkLayer);
    }
  }
}
//请求轨迹数据
function getShipTrackList(params: ParamsType) {
  return new Promise((resolve) => {
    const getShipListPromise = getSingleShipTrack(params);
    getShipListPromise
      .then((res) => {
        console.log(res);
        if (!res || res.success !== true) {
          loading.value = false;
          window.$message.error("API接口请求失败");
          return;
        }
        const { info } = res;
        resolve(info);
      })
      .catch((e) => {
        loading.value = false;
        console.log(e);
      });
  });
}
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
    cursor: pointer;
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
</style>
