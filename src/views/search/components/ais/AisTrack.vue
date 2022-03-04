<template>
  <div class="track">
    <n-tooltip trigger="hover" placement="left">
      <template #trigger>
        <n-button
          quaternary
          circle
          :focusable="false"
          :class="isTrack ? 'track-active' : ''"
          @click="toggleShowTrack"
        >
          <n-icon size="24" color="#fff">
            <svg t="1646300462131" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M843.776 761.856H180.224c-16.384 0-30.72-12.288-30.72-30.72v-12.288c0-16.384 12.288-30.72 30.72-30.72h129.024c20.48 0 38.912-16.384 38.912-38.912s-16.384-34.816-36.864-34.816H180.224c-59.392 0-106.496 47.104-106.496 106.496v12.288c0 59.392 47.104 106.496 106.496 106.496h661.504c16.384 0 30.72 12.288 30.72 30.72v10.24c0 16.384-12.288 30.72-30.72 30.72H294.912c-20.48 0-38.912 16.384-38.912 38.912 0 20.48 16.384 38.912 38.912 38.912h546.816c59.392 0 106.496-47.104 106.496-106.496v-12.288c2.048-61.44-47.104-108.544-104.448-108.544z"
              />
              <path
                d="M512 36.864c-137.216 0-247.808 110.592-247.808 247.808S432.128 663.552 512 663.552c102.4 0 247.808-241.664 247.808-378.88S647.168 36.864 512 36.864zM512 409.6c-69.632 0-126.976-57.344-126.976-126.976s57.344-126.976 126.976-126.976 126.976 57.344 126.976 126.976S581.632 409.6 512 409.6z"
              />
            </svg>
          </n-icon>
        </n-button>
      </template>
      <span>显示/关闭轨迹</span>
    </n-tooltip>
  </div>
</template>

<script>
import { computed, onMounted, reactive, ref, toRefs, toRaw } from "vue";
import { useStore } from 'vuex'
import { NTooltip, NButton, NIcon } from "naive-ui";
import mapUtils from "@/utils/mapUtils.js";

export default {
  components: { NTooltip, NButton, NIcon },
  name: "AisTrack",
  setup() {
    const isTrack = ref(false)
    let trackLayer = []
    const state = reactive({
      map: null,
    })
    const store = useStore()
    //轨迹线按钮切换事件
    const toggleShowTrack = () => {
      if (isTrack.value) {
        //删除风场
        removeTrack()
        isTrack.value = false
      } else {
        //添加风场
        initMap()
        addTrack()
        isTrack.value = true
      }
    }
    //初始化地图配置
    function initMap() {
      state.map = computed(() => store.state.mapOptions.map)
    }
    //轨迹线
    async function addTrack() {
      const _map = toRaw(state.map)
      let trackNodes = [
        { lat: 25, lng: 130, time: '2022-01-01' },
        { lat: 26, lng: 134, time: '2022-01-02' },
        { lat: 28, lng: 135, time: '2022-01-03' },
        { lat: 29, lng: 136, time: '2022-01-04' },
        { lat: 31, lng: 137, time: '2022-01-05' },
      ];
      let pointsArr = []
      trackNodes.forEach(item => {
        pointsArr.push([item.lat, item.lng])
      })
      //step1,绘制基础路线
      let polylineLayer = await mapUtils.drawPolyline(_map, pointsArr, '#5298ff', 7)
      trackLayer.push(polylineLayer)
      //step2,基础路线加箭头
      let polylineDecoratorLayer = await mapUtils.drawPolylineDecorator(_map, polylineLayer)
      trackLayer.push(polylineDecoratorLayer)
      //step3,画节点和其标注
      const sumNodes = trackNodes.length
      for (let i = 0; i < sumNodes; i++) {
        let markerLayer = await mapUtils.drawCustomMark(trackNodes[i].lng, trackNodes[i].lat, _map, 'src/assets/img/circle.png')
        let textLayer = await mapUtils.drawTextMarker(_map, trackNodes[i].time, trackNodes[i].lat, trackNodes[i].lng)
        trackLayer.push(markerLayer, textLayer)
        if (i === 0) {
          //起点
          let startMarkLayer = await mapUtils.drawCustomMark(trackNodes[i].lng, trackNodes[i].lat, _map, 'src/assets/img/start.png', [30, 30], [15, 30])
          trackLayer.push(startMarkLayer)
        } else if (i === sumNodes - 1) {
          //终点
          let endMarkLayer = await mapUtils.drawCustomMark(trackNodes[i].lng, trackNodes[i].lat, _map, 'src/assets/img/end.png', [30, 30], [15, 30])
          trackLayer.push(endMarkLayer)
        }
      }
    }
    //删除轨迹线
    function removeTrack() {
      trackLayer.forEach(layer => {
        layer.remove()
      })
      trackLayer = []
    }
    onMounted(() => {
    });
    return {
      isTrack,
      toggleShowTrack,
    };
  },
};
</script>

<style lang="scss" scoped>
.track-active {
  background-color: #00bfbf;
}
.n-button:hover {
  background-color: #00caca;
}
</style>
