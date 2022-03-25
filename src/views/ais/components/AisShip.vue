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
import { computed, reactive, ref, toRefs, toRaw, onBeforeMount } from "vue";
import { useStore } from 'vuex'
import { NTooltip, NButton, NIcon, NModal, NCard } from "naive-ui";
import { Ship } from '@vicons/tabler'
import * as L from "leaflet";
import { getShipList } from '@/api/ais'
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
      layerGroup: null,
      shipList: [],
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
      console.log(state.shipList);
      state.shipList.forEach(item => {
        let html = `
        <h3>船只详情:</h3>
        <table border="1" cellspacing="0" width="500px" height="240px">
          <tr>
            <td class="title">船名</td>
            <td>${item.shipName || '-'}</td>
            <td class="title">中文船名</td>
            <td>-</td>
          </tr>
          <tr>
            <td class="title">呼号</td>
            <td>${item.callSign || '-'}</td>
            <td class="title">MMSI</td>
            <td>${item.mmsi || '-'}</td>
          </tr>
          <tr>
            <td class="title">IMO</td>
            <td>${item.imo || '-'}</td>
            <td class="title">类型</td>
            <td>${item.shipType || '-'}</td>
          </tr>
          <tr>
            <td class="title">状态</td>
            <td>${item.shipStatus || '-'}</td>
            <td class="title">长宽吃水</td>
            <td>${item.length || '-'}m x ${item.width || '-'}m x ${item.draught || '-'}m</td>
          </tr>
          <tr>
            <td class="title">经度</td>
            <td>${item.longitude || '-'}</td>
            <td class="title">纬度</td>
            <td>${item.latitude || '-'}</td>
          </tr>
          <tr>
            <td class="title">船首向</td>
            <td>${item.trackDirection || '-'}</td>
            <td class="title">航迹向</td>
            <td>${item.trackDirection || '-'}</td>
          </tr>
          <tr>
            <td class="title">航速</td>
            <td>${item.shipSpeed || '-'}</td>
            <td class="title">目的地</td>
            <td>${item.destination || '-'}</td>
          </tr>
          <tr>
            <td class="title">预到时间</td>
            <td>${item.eta || '-'}</td>
            <td class="title">更新时间</td>
            <td>${item.timestamp || '-'}</td>
          </tr>
        </table>
        `;
        let marker = L.marker([item.latitude, item.longitude], {
          icon: L.icon({
            iconUrl: shipImgPath,
            iconSize: [14, 14],
            iconAnchor: [7, 7]
          }),
          rotationAngle: 45,
          draggable: true
        }).bindPopup(html);
        markers.push(marker);
      })
      state.shipLayer.addLayers(markers);
      console.log(state.shipLayer);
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
    //时间格式化
    onBeforeMount(() => {
      const getShipListPromise = getShipList({ shipType: 70, shipSpeed: '', shipLength: '' });
      getShipListPromise.then(res => {
        console.log(res);
        const { code, data } = res
        console.log(code, data);
        if (code !== 200) return;
        state.shipList = data?.records
        console.log(state.shipList);
      })
    })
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
