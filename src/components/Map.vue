<template>
  <div id="map">
    <div class="lnglat" v-show="lng">
      <span>{{ lat }}</span>
      <span>{{ lng }}</span>
    </div>
    <div :class="isLargeDisplay ? 'area-pc' : 'area-mobile'" v-show="area">
      <span>面积 : {{ area }}</span>
      <sup>2</sup>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted, computed } from "vue";
import * as L from "leaflet";
import { Map, TileLayer, LatLng } from "leaflet";
import { useStore } from "vuex";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';
import bus from "@/utils/bus.js";

const { isLargeDisplay } = useIsLargeDisplay();
const store = useStore();
const area = computed(() => {
  let tempArea = store.state.mapOptions.area;
  if (tempArea === '') {
    return false
  } else {
    let area
    if (tempArea > 10000000) {
      area = (tempArea / 1000000).toFixed(2)
      area = Number(area).toLocaleString() + ' Km'
    } else {
      area = tempArea.toFixed(2)
      area = Number(area).toLocaleString() + ' m'
    }
    return area
  }
})
let map: Map | null = null
const lng = ref<string>("")
const lat = ref<string>("")
let aisShipLayer = ref<any>(null)
const TDTLayer: TileLayer = L.tileLayer(
  // "https://t4.tianditu.gov.cn/DataServer?T=img_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c",//T=img_w影像服务
  "https://t0.tianditu.gov.cn/DataServer?T=vec_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c", //T=vec_w矢量
);
const TDTLabel: TileLayer = L.tileLayer(
  "https://t0.tianditu.gov.cn/DataServer?T=cva_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c", //T=cva_w注记
);
//初始化地图
const initMap = () => {
  map = new Map("map", {
    center: [23.024, 114.506], // 地图中心
    zoom: 4, //缩放比列
    maxZoom: 20,
    minZoom: 2,
    layers: [TDTLayer, TDTLabel],
    zoomControl: true, //不禁用 + - 按钮
    doubleClickZoom: false, // 禁用双击放大
    attributionControl: false, // 移除右下角leaflet标识
    // zoomAnimation: false,
    // fadeAnimation: true, 
    // markerZoomAnimation: true
  });
  L.control.scale().addTo(map);
  getLonlat();
  initMarkersCanvas();
  store.commit('mapOptions/updateMap', map);
}

//初始化画布图层
function initMarkersCanvas() {
  aisShipLayer.value = new L.MarkersCanvas();
  aisShipLayer.value.addTo(map);
  store.commit('aisOptions/setAisShipLayer', aisShipLayer.value);
}
//获取经纬度
function getLonlat() {
  map?.on("mousemove", (e: { latlng: LatLng }) => {
    lng.value = (e.latlng.lng > 0 ? e.latlng.lng.toFixed(4) + '° E' : -e.latlng.lng.toFixed(4) + '° W');
    lat.value = (e.latlng.lat > 0 ? e.latlng.lat.toFixed(4) + '° N' : -e.latlng.lat.toFixed(4) + '° S');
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
    // align-content: left;
    bottom: 10px;
    right: 20px;
    z-index: 999;
    color: #fff;
    padding: 2px 6px;
    background-color: #00bfbf;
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
  //mobile
  .area-mobile {
    position: absolute;
    bottom: 38px;
    left: 6px;
    width: 120px;
    text-align: center;
    z-index: 999;
    color: #fff;
    padding: 0 4px;
    background-color: #00bfbf;
    border-radius: 2px;
    span {
      font-size: 12px;
    }
  }
}
</style>
