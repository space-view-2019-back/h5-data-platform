<template>
  <div id="map">
    <!-- 显示经纬度 -->
    <div class="lnglat" v-show="lng">
      <span>{{ lat }}</span>
      <span>{{ lng }}</span>
    </div>
    <!-- 显示多边形面积 -->
    <div
      :class="isLargeDisplay ? 'area-pc' : 'area-mobile'"
      v-show="isLargeDisplay && area"
    >
      <span>面积 : {{ area }}</span>
      <sup>2</sup>
    </div>
    <!-- 底图切换 -->
    <div class="basemap">
      <base-map-change
        @changeMap="changeMap"
        :baseMap="baseMap"
        :isBingMapLabel="isBingMapLabel"
        @changeBingLabelStatus="changeBingLabelStatus"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted, computed } from "vue";
import * as L from "leaflet";
import { Map, TileLayer, LatLng } from "leaflet";
import { useStore } from "vuex";
import baseMapChange from "@/components/BaseMapChange.vue";
import useIsLargeDisplay from "@/hooks/useIsLargeDisplay";
import bus from "@/utils/bus.js";
import "leaflet-markers-canvas"; //海量点
import "@/utils/L.LabelTextCollision.js";
import "leaflet-bing-layer";

const { isLargeDisplay } = useIsLargeDisplay();
const store = useStore();
const area = computed(() => {
  let tempArea = store.state.mapOptions.area;
  if (tempArea === "") {
    return false;
  } else {
    let area;
    if (tempArea > 10000000) {
      area = (tempArea / 1000000).toFixed(2);
      area = Number(area).toLocaleString() + " Km";
    } else {
      area = tempArea.toFixed(2);
      area = Number(area).toLocaleString() + " m";
    }
    return area;
  }
});
const lng = ref<string>("");
const lat = ref<string>("");
const TDTLayer: TileLayer = L.tileLayer(
  "https://t4.tianditu.gov.cn/DataServer?T=vec_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c" //T=vec_w矢量
);
const TDTLabel: TileLayer = L.tileLayer(
  "https://t4.tianditu.gov.cn/DataServer?T=cva_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c"
);
let BingMap: TileLayer | null = null;
function addBingMap(isBingMapLabel: boolean): TileLayer {
  BingMap = L.tileLayer.bing({
    bingMapsKey: "AhzYGR4UaEPxePcDcG1g8ZpvUV4xoespdD_LydN9oh0S9XAgMfE8jEzrem1WxTxU",
    imagerySet: isBingMapLabel ? "AerialWithLabelsOnDemand" : "Aerial",
    culture: "zh-Hans",
    maxZoom: 19,
  });
  return BingMap!;
}
//初始化地图
const initMap = () => {
  window.map = new Map("map", {
    center: [23.024, 114.506], // 地图中心
    zoom: 4, //缩放比列
    maxZoom: 19,
    minZoom: 2,
    layers: [TDTLayer, TDTLabel],
    zoomControl: true, //不禁用 + - 按钮
    doubleClickZoom: false, // 禁用双击放大
    attributionControl: false, // 移除右下角leaflet标识
  });
  if (baseMap.value === "street") {
    addBingMap(isBingMapLabel.value).addTo(window.map!);
  }
  L.control.scale().addTo(window.map);
  getLonlat();
};

const baseMap = computed(() => store.state.mapOptions.baseMap);
const isBingMapLabel = computed(() => store.state.mapOptions.isBingMapLabel);

const changeMap = (val: "vector" | "street") => {
  if (baseMap.value === val) return;
  if (val === "vector") {
    window.map?.removeLayer(BingMap!);
  } else {
    addBingMap(isBingMapLabel.value).addTo(window.map!);
  }
  store.commit("mapOptions/setBaseMap", val);
};

const changeBingLabelStatus = (val: boolean) => {
  if (baseMap.value === "vector") {
    store.commit("mapOptions/setBingMapLabel", val);
    addBingMap(isBingMapLabel.value).addTo(window.map!);
  } else {
    if (val === isBingMapLabel.value) return;
    window.map?.removeLayer(BingMap!);
    store.commit("mapOptions/setBingMapLabel", val);
    addBingMap(isBingMapLabel.value).addTo(window.map!);
  }
  store.commit("mapOptions/setBaseMap", "street");
};

//获取经纬度
function getLonlat() {
  window.map?.on("mousemove", (e: { latlng: LatLng }) => {
    lng.value =
      e.latlng.lng > 0
        ? e.latlng.lng.toFixed(4) + "° E"
        : -e.latlng.lng.toFixed(4) + "° W";
    lat.value =
      e.latlng.lat > 0
        ? e.latlng.lat.toFixed(4) + "° N"
        : -e.latlng.lat.toFixed(4) + "° S";
  });
}
onMounted(() => {
  initMap();
  bus.$on("getLonlat", getLonlat); //画矩形时清除mousemove之后，完成绘制后再激活mousemove
});
onUnmounted(() => {
  bus.$off("getLonlat");
});
</script>

<style lang="scss" scoped>
#map {
  width: 100%;
  height: 100vh;
  z-index: 1;
  .lnglat {
    position: absolute;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    bottom: 80px;
    right: 12px;
    z-index: 999;
    color: #fff;
    padding: 2px 6px;
    background-color: #00bfbf;
    border-radius: 0px;
  }
  .basemap {
    position: absolute;
    bottom: 5px;
    right: 6px;
    z-index: 999;
    color: #fff;
    padding: 2px 6px;
    border-radius: 5px;
  }
  //pc
  .area-pc {
    position: absolute;
    bottom: 10px;
    left: 50%;
    margin-left: -70px;
    text-align: center;
    z-index: 999;
    color: #fff;
    padding: 2px 6px;
    background-color: #00bfbf;
    border-radius: 5px;
  }
}
</style>
