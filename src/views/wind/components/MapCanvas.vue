<template>
  <div id="map-canvas">
    <div class="lnglat" v-show="lng">
      <span>{{ lat }}</span>
      <span>{{ lng }}</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from "vue";
import * as L from "leaflet";
import { Map, TileLayer, LatLng } from "leaflet";
import Rainbow from "rainbowvis.js";
import { csvParse } from "d3-dsv";
import axios from "axios";

let map: Map;
const lng = ref<string>("");
const lat = ref<string>("");
const TDTLayer: TileLayer = L.tileLayer(
  "https://t4.tianditu.gov.cn/DataServer?T=img_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c" //T=img_w影像服务
);
//初始化地图
const initMap = () => {
  map = new Map("map-canvas", {
    center: [23.024, 114.506], // 地图中心
    zoom: 3,
    maxZoom: 16,
    zoomControl: true,
    attributionControl: false,
    wheelPxPerZoomLevel: 120,
    layers: [TDTLayer],
    renderer: L.canvas(), // 采用Circle描点形式绘制时，由于点的数量太多，会造成页面缩放卡顿，所以选择采用Canvas渲染提高性能
  });
  L.control.scale().addTo(map);
  addHeatMap();
  getLonlat();
};
//热力图
const addHeatMap = async () => {
  const rainbow = new Rainbow();
  const gradient: { [key: number | string]: string } = {};
  rainbow.setSpectrum("blue", "aqua", "lime", "yellow", "red");
  rainbow.setNumberRange(0, 1);
  for (let i = 0; i <= 10; i++) {
    let key = i / 10;
    gradient[key] = "#" + rainbow.colorAt(key);
  }
  const valueArray: number[] = [];
  const res = await axios.get("all.csv");
  const resArray = csvParse(res.data);
  resArray.forEach((item) => {
    (item["value"] as unknown as number) = Math.abs(Number(item["Sws"]));
    //异常值剔除
    if ((item["value"] as unknown as number) < 100) {
      valueArray.push(item["value"] as unknown as number);
    }
  });
  console.log(valueArray);
  // let maxValue = Math.max(...valueArray)
  let maxValue = 20;
  resArray.forEach((item) => {
    let colorValue = ((item["value"] as unknown as number) / maxValue).toFixed(
      1
    );
    let circleMarker = L.circleMarker(
      [Number(item["Sws_lat"]), Number(item["Sws_lon"])],
      {
        radius: 1,
        color: "transparent",
        fillColor: gradient[colorValue],
        fillOpacity: 0.8,
      }
    ).addTo(map);
  });
};
//获取经纬度
function getLonlat() {
  map?.on("mousemove", (e: { latlng: LatLng }) => {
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
});
onUnmounted(() => {});
</script>

<style lang="scss" scoped>
#map-canvas {
  width: 100%;
  height: 100vh;
  z-index: 1;
  .lnglat {
    position: absolute;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    bottom: 5px;
    right: 4px;
    z-index: 999;
    color: #fff;
    padding: 2px 6px;
    background-color: #00bfbf;
    border-radius: 0px;
  }
}
</style>
