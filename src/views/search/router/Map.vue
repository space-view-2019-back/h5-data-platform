<template>
  <div id="map">
    <div class="lnglat" v-show="lng">经度: {{ lng }} , 纬度: {{ lat }}</div>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs, onUnmounted } from "vue";
import * as L from "leaflet";
import { useStore } from "vuex";
import bus from "@/utils/bus.js";

export default {
  name: "Map",
  setup(props) {
    const store = useStore();
    const state = reactive({
      map: null,
      TDTLayer: null,
      TDTLabel: null,
      wmsLayer: null,
      lng: "",
      lat: "",
    });
    const methods = {
      test() {
        console.log("bus");
      },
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
        L.control.scale().addTo(state.map);
        store.state.mapOptions.map = state.map; //存储map实例到vuex中
        methods.getLonlat();
      },
      getLonlat() {
        let timer = null;
        state.map.on("mousemove", ({ latlng }) => {
          clearTimeout(timer);
          timer = setTimeout(() => {
            state.lng = latlng.lng.toString().substr(0, 7);
            state.lat = latlng.lat.toString().substr(0, 6);
          }, 20);
        });
      },
      addShpScript(){
        let url='/src/utils/leaflet.shpfile.js'
        let script = document.createElement('script')
        script.setAttribute('type',"module")
        script.setAttribute('src',url)
        document.getElementsByTagName('body')[0].appendChild(script);
      }
    };
    bus.$on("getLonlat", methods.getLonlat); //画矩形时清除mousemove之后，完成绘制后再激活mousemove
    onMounted(() => {
      methods.initDate();
      methods.addShpScript();
    });
    onUnmounted(() => {
      bus.$off("getLonlat");
    });
    return {
      ...toRefs(state),
      ...methods,
      store,
    };
  },
};
</script>

<style lang="scss" scoped>
#map {
  width: 100%;
  height: 100vh;
  z-index: 1;
  .lnglat {
    position: absolute;
    bottom: 10px;
    right: 20px;
    z-index: 999;
    color: #fff;
    padding: 2px 6px;
    background-color: rgba(0, 0, 0, 0.7);
    border-radius: 5px;
  }
}
</style>
