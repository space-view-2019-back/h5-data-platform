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

<script>
import { reactive, onMounted, toRefs, onUnmounted, computed, toRaw } from "vue";
import * as L from "leaflet";
import { useStore } from "vuex";
import bus from "@/utils/bus.js";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';

export default {
  name: "Map",
  setup(props) {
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
    const state = reactive({
      map: null,//地图实例
      lng: "",//经度
      lat: "",//纬度
      area,//感兴趣区域面积
    });
    let aisShipLayer = null
    const methods = {
      initMap() {
        /**
         * 天地图
         */
        const TDTLayer = L.tileLayer(
          // "https://t4.tianditu.gov.cn/DataServer?T=img_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c",//T=img_w影像服务
          "https://t0.tianditu.gov.cn/DataServer?T=vec_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c", //T=vec_w矢量
        );
        const TDTLabel = L.tileLayer(
          "https://t0.tianditu.gov.cn/DataServer?T=cva_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c", //T=cva_w注记
        );
        state.map = L.map("map", {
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
        L.control.scale().addTo(state.map);
        store.state.mapOptions.map = state.map; //存储map实例到vuex中
        methods.getLonlat();
        methods.initMarkersCanvas();
      },
      initMarkersCanvas() {
        aisShipLayer = new L.MarkersCanvas();
        aisShipLayer.addTo(toRaw(state.map));
        store.commit('aisOptions/setAisShipLayer', aisShipLayer);
      },
      getLonlat() {
        let timer = null;
        state.map.on("mousemove", ({ latlng }) => {
          clearTimeout(timer);
          timer = setTimeout(() => {
            state.lng = (latlng.lng > 0 ? latlng.lng.toFixed(4) + '° E' : -latlng.lng.toFixed(4) + '° W');
            state.lat = (latlng.lat > 0 ? latlng.lat.toFixed(4) + '° N' : -latlng.lat.toFixed(4) + '° S');
          }, 12);
        });
      },
      addShpScript() {
        // let url = '/src/utils/leaflet.shpfile.js'
        // let script = document.createElement('script')
        // script.setAttribute('type', "module")
        // script.setAttribute('src', url)
        // document.getElementsByTagName('body')[0].appendChild(script);
      }
    };
    onMounted(() => {
      methods.initMap();
      // methods.addShpScript();
      bus.$on("getLonlat", methods.getLonlat); //画矩形时清除mousemove之后，完成绘制后再激活mousemove
    });
    onUnmounted(() => {
      bus.$off("getLonlat");
    });
    return {
      isLargeDisplay,
      ...toRefs(state),
      ...methods,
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
