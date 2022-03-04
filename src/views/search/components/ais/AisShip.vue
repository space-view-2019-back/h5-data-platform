<template>
  <div class="ship">
    <n-tooltip trigger="hover" placement="left">
      <template #trigger>
        <n-button
          quaternary
          circle
          :focusable="false"
          :disabled="loading"
          :class="isShip ? 'ship-active' : ''"
          @click="toggleShowShip"
        >
          <n-icon size="24" color="#fff">
            <ship />
          </n-icon>
        </n-button>
      </template>
      <span v-if="!loading">显示/隐藏区域内船</span>
      <span v-if="loading">数据删除中,请等待...</span>
    </n-tooltip>
  </div>
  <n-modal v-model:show="loading" :mask-closable="false">
    <n-card
      style="width: 200px"
      size="small"
      :bordered="false"
      role="dialog"
      aria-modal="true"
    >数据删除中,请等待...</n-card>
  </n-modal>
</template>

<script>
import { computed, reactive, ref, toRefs, toRaw } from "vue";
import { useStore } from 'vuex'
import { NTooltip, NButton, NIcon, NModal, NCard } from "naive-ui";
import { Ship } from '@vicons/tabler'
import * as L from "leaflet";
import shipImgPath from '@/assets/img/ship.png'

export default {
  components: { NTooltip, NButton, NIcon, Ship, NModal, NCard },
  name: "AisShip",
  setup() {
    const store = useStore()
    let markers = reactive([])
    let loading = ref(false)
    const state = reactive({
      map: null,
      shipLayer: null,
    })
    //初始化地图配置
    function initMap() {
      state.map = computed(() => store.state.mapOptions.map)
      state.shipLayer = L.canvasIconLayer({}).addTo(toRaw(state.map));
      // state.shipLayer = L.canvasMarkerLayer({}).addTo(toRaw(state.map));
      // state.shipLayer.addOnClickListener(function (e, data) { console.log(data) });
    }
    //加载船只
    function addShip() {
      for (var i = 0; i < 400; i++) {
        let html = `
      <h3>船只详情:</h3>
      <table border="1" cellspacing="0" width="500px" height="240px">
        <tr>
          <td class="title">船名</td>
          <td>中远海白羊座</td>
          <td class="title">中文船名</td>
          <td>-</td>
        </tr>
        <tr>
          <td class="title">呼号</td>
          <td>VRNW4</td>
          <td class="title">MMSI</td>
          <td>477585600</td>
        </tr>
        <tr>
          <td class="title">IMO</td>
          <td>9535785</td>
          <td class="title">类型</td>
          <td>其他油船</td>
        </tr>
        <tr>
          <td class="title">状态</td>
          <td>靠泊</td>
          <td class="title">长宽吃水</td>
          <td>330mX60mX20m</td>
        </tr>
        <tr>
          <td class="title">经度</td>
          <td>110º 24.433 E</td>
          <td class="title">纬度</td>
          <td>21º 9.206 N</td>
        </tr>
        <tr>
          <td class="title">船首向</td>
          <td>4度</td>
          <td class="title">航迹向</td>
          <td>213.1度</td>
        </tr>
        <tr>
          <td class="title">航速</td>
          <td>0节</td>
          <td class="title">目的地</td>
          <td>ZHANJH</td>
        </tr>
        <tr>
          <td class="title">预到时间</td>
          <td>2022-03-01 07:00</td>
          <td class="title">更新时间</td>
          <td>2022-03-03 09:38:01</td>
        </tr>
      </table>
      `;
        let marker = L.marker([0 + Math.random() * 30, 80 + Math.random() * 80], {
          icon: L.icon({
            // iconUrl: 'src/assets/img/ship-direction.png',
            iconUrl: shipImgPath,
            iconSize: [14, 14],
            iconAnchor: [7, 7]
          }),
          rotationAngle: 45,
          draggable: true
        }).bindPopup(html);
        markers.push(marker);
      }
      state.shipLayer.addLayers(markers);
    }
    //船只操作事件
    const isShip = ref(false)
    function sleep(time) {
      return new Promise((resolve) => setTimeout(resolve, time))
    }
    const toggleShowShip = async () => {
      if (isShip.value) {
        loading.value = true
        await sleep(100)
        try {
          markers.forEach((item, index) => {
            state.shipLayer.removeLayer(item)//removeLayer
          })
        } catch (error) {
          console.log(error);
        } finally {
          loading.value = false
          markers = []
          isShip.value = false
        }
      } else {
        loading.value = true
        // await sleep(100)
        initMap()
        addShip()
        isShip.value = true
        loading.value = false
      }
    }

    return {
      loading,
      ...toRefs(state),
      isShip,
      toggleShowShip,
    };
  },
};
</script>

<style lang="scss" scoped>
.n-button:hover {
  background-color: #00caca;
}

.ship-active {
  background-color: #00bfbf;
}
</style>
