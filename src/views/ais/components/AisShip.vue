<template>
  <div class="ship">
    <n-button
      text
      :focusable="false"
      :disabled="isDisabled"
      @click="toggleShowShip"
      :class="{ active: hasShip }"
    >
      <n-icon size="16">
        <ship />
      </n-icon>
      <span>{{ hasShip ? '删除全部' : '全部船舶' }}</span>
    </n-button>
  </div>
  <n-modal v-model:show="loading" :mask-closable="false">
    <n-card
      style="width: 200px"
      size="small"
      :bordered="false"
      role="dialog"
      aria-modal="true"
    >数据{{ hasShip ? '删除' : '加载' }}中,请稍后...</n-card>
  </n-modal>
</template>

<script lang="ts" setup>
import { computed, ref, onBeforeMount, toRaw } from "vue";
import { useStore } from 'vuex'
import { NButton, NIcon, NModal, NCard } from "naive-ui";
import { Ship } from '@vicons/tabler'
import { getShipList } from '@/api/ais'
import { addAisShip } from '@/utils/aisUtils'
import { sleep } from "@/utils/asyncUtils";
import movingShipImgPath from '@/assets/img/movingShip.png'
import staticShipImgPath from '@/assets/img/staticShip.png'
import { ShipListType, MarkOptionsType } from './typing'
import bus from "@/utils/bus";

const store = useStore()
const loading = ref<boolean>(false)//加载状态条
const isDisabled = ref<boolean>(true)//数据请求到之前，设置不可点击
const map = computed(() => store.state.mapOptions.map);
const aisShipLayer = computed(() => store.state.aisOptions.aisShipLayer);
const hasShip = computed(() => store.state.aisOptions.hasShip);//是否已经加载了船舶数据
const markers = computed(() => store.state.aisOptions.markers);//船舶图标
let shipList: ShipListType[] = []//请求的船舶数据
let totalShip: number//当前船舶总数
//切换显示和隐藏船舶
const toggleShowShip = async () => {
  if (hasShip.value) {
    //一次性删除
    deleteAllShip()
  } else {
    loading.value = true
    await sleep(100)
    addShip()
    store.commit('aisOptions/setHasShip', true)
    loading.value = false
  }
}
//删除所有船舶
const deleteAllShip = () => {
  //删除船只
  if (!hasShip.value) return
  aisShipLayer.value?.removeMarkers(markers.value);
  store.commit('aisOptions/setHasShip', false)
  store.commit('aisOptions/setTotalShip', null)
}
//加载所有船舶
function addShip() {
  const Options: MarkOptionsType = {
    iconUrls: { movingShipImgPath, staticShipImgPath },
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  }
  if (totalShip < 1) {
    window.$message.warning('没有船舶数据')
    return
  }
  const markersNew = addAisShip(toRaw(map.value), shipList, toRaw(aisShipLayer.value), Options)
  totalShip = markersNew?.length
  store.commit('aisOptions/setMarkers', markersNew)
  store.commit('aisOptions/setTotalShip', totalShip)
}
//请求船舶数据
function getAllShipList() {
  const params = {}
  const getShipListPromise = getShipList(params);
  getShipListPromise.then(res => {
    console.log(res);
    if (!res || res.success !== true) {
      loading.value = false
      return
    };
    const { info } = res
    shipList = info || []
    totalShip = shipList.length || 0
    isDisabled.value = false
    console.log(shipList);
  }).catch(e => console.log(e))
}
onBeforeMount(() => {
  bus.$on('clearShip', deleteAllShip)
  getAllShipList()
})
</script>

<style lang="scss" scoped>
.ship {
  display: flex;
  align-items: center;
  height: 100%;
  width: 100%;
  .n-button {
    color: #465a3e;
    height: 100% !important;
    width: 100%;
    // padding: 0 10px;
    span {
      margin-left: 2px;
    }
    &:hover {
      color: #2770d4;
    }
  }
  .active {
    color: #2770d4;
  }
}
</style>
