<template>
  <div id="map"></div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import * as L from "leaflet";
import { useStore } from "vuex";



export default {
  name: "Map",
  setup(props) {
    const store = useStore();
    const state = reactive({
      map: null,
      TDTLayer: null,
      TDTLabel: null,
      wmsLayer: null,
    });
    const methods = {
      initDate() {
        /**
         * 天地图
         */
        state.TDTLayer = L.tileLayer(
          // "https://t4.tianditu.gov.cn/DataServer?T=img_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c",//T=img_w影响服务
          "https://t4.tianditu.gov.cn/DataServer?T=vec_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c", //T=vec_w矢量
          {
            maxZoom: 20,
          }
        );
        state.TDTLabel = L.tileLayer(
          "https://t4.tianditu.gov.cn/DataServer?T=cva_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c", //T=cva_w注记
          {
            maxZoom: 20,
          }
        );
        state.map = L.map("map", {
          center: [23.02404009136253, 114.50641060224784], // 地图中心
          zoom: 4, //缩放比列
          layers: [state.TDTLayer, state.TDTLabel],
          zoomControl: true, //不禁用 + - 按钮
          doubleClickZoom: false, // 禁用双击放大
          attributionControl: false, // 移除右下角leaflet标识
        });
        store.state.mapOptions.map = state.map; //存储map实例到vuex中
        //this.map.removeLayer(name)  // 移除图层
      },
    };
    onMounted(() => {
      methods.initDate();
    });
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style scoped>
#map {
  width: 100%;
  height: 100vh;
  z-index: 1;
}
</style>
