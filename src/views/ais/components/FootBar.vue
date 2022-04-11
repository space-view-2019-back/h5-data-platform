<template>
  <div class="toolbar">
    <div class="all-ship">
      <AisShip />
    </div>
    <div class="filter-ship" @click="isFilter" :class="[isFilterPanel ? 'active' : 'notactive']">
      <n-icon size="16">
        <Filter />
      </n-icon>
      <span>船舶过滤</span>
    </div>
    <div
      class="single-ship"
      @click="isSingleShipSearch"
      :class="[isSingleShipSearchPanel ? 'active' : 'notactive']"
    >
      <n-icon size="16">
        <Search />
      </n-icon>
      <span>单船检索</span>
    </div>
    <div class="single-track" @click="isTrack" :class="[isTrackPanel ? 'active' : 'notactive']">
      <n-icon size="16">
        <svg t="1646300462131" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M843.776 761.856H180.224c-16.384 0-30.72-12.288-30.72-30.72v-12.288c0-16.384 12.288-30.72 30.72-30.72h129.024c20.48 0 38.912-16.384 38.912-38.912s-16.384-34.816-36.864-34.816H180.224c-59.392 0-106.496 47.104-106.496 106.496v12.288c0 59.392 47.104 106.496 106.496 106.496h661.504c16.384 0 30.72 12.288 30.72 30.72v10.24c0 16.384-12.288 30.72-30.72 30.72H294.912c-20.48 0-38.912 16.384-38.912 38.912 0 20.48 16.384 38.912 38.912 38.912h546.816c59.392 0 106.496-47.104 106.496-106.496v-12.288c2.048-61.44-47.104-108.544-104.448-108.544z"
          />
          <path
            d="M512 36.864c-137.216 0-247.808 110.592-247.808 247.808S432.128 663.552 512 663.552c102.4 0 247.808-241.664 247.808-378.88S647.168 36.864 512 36.864zM512 409.6c-69.632 0-126.976-57.344-126.976-126.976s57.344-126.976 126.976-126.976 126.976 57.344 126.976 126.976S581.632 409.6 512 409.6z"
          />
        </svg>
      </n-icon>
      <span>轨迹查询</span>
    </div>
  </div>
  <div :class="isLargeDisplay ? 'total-ship-pc' : 'total-ship-mobile'" v-if="!!totalShip">
    <span>当前船舶总数</span>
    <span class="total-num">{{ totalShip }}</span>
  </div>
  <!-- 船舶过滤面板 -->
  <n-collapse-transition class="filterpanel" v-show="isFilterPanel">
    <FilterShip />
  </n-collapse-transition>
  <!-- 单船检索面板 -->
  <n-collapse-transition class="filterpanel" v-show="isSingleShipSearchPanel">
    <SingleShipSearch />
  </n-collapse-transition>
  <!-- 轨迹查询面板 -->
  <n-collapse-transition class="filterpanel" v-show="isTrackPanel">
    <TrackSearch />
  </n-collapse-transition>
</template>

<script lang="ts" setup>
import { ref, computed, onBeforeMount, onBeforeUnmount } from 'vue'
import { useStore } from 'vuex'
import { NIcon, NCollapseTransition } from 'naive-ui'
import { Search } from '@vicons/ionicons5'
import { Filter } from '@vicons/tabler'
import FilterShip from './FilterShip.vue'
import AisShip from './AisShip.vue'
import SingleShipSearch from './SingleShipSearch.vue'
import TrackSearch from './TrackSearch.vue'
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay'
import bus from '@/utils/bus'

const store = useStore()
const { isLargeDisplay } = useIsLargeDisplay()
const isFilterPanel = ref<boolean>(false)
const isSingleShipSearchPanel = ref<boolean>(false)
const isTrackPanel = ref<boolean>(false)
const isFilter = () => {
  isSingleShipSearchPanel.value = false
  isTrackPanel.value = false
  isFilterPanel.value = !isFilterPanel.value
}
const isSingleShipSearch = () => {
  isFilterPanel.value = false
  isTrackPanel.value = false
  isSingleShipSearchPanel.value = !isSingleShipSearchPanel.value
}
const isTrack = () => {
  isSingleShipSearchPanel.value = false
  isFilterPanel.value = false
  isTrackPanel.value = !isTrackPanel.value
}
const totalShip = computed(() => store.state.aisOptions.totalShip)
const closePanel = (index: 'filterShip' | 'singleShip' | 'track') => {
  if (isLargeDisplay.value) return
  if (index === 'filterShip') isFilter()
  if (index === 'singleShip') isSingleShipSearch()
  if (index === 'track') isTrack()
}
function createArray<T>(length: number, value: T): Array<T> {
  let result: T[] = [];
  for (let i = 0; i < length; i++) {
    result[i] = value;
  }
  return result;
}

createArray<string>(3, 'x')
onBeforeMount(() => {
  bus.$on('closePanel', closePanel)
})
onBeforeUnmount(() => {
  bus.$off('closePanel')
})
</script>
<style lang="scss" scoped>
.toolbar {
  background-color: #fff;
  box-shadow: 0 1px 2px rgba($color: #000000, $alpha: 0.25);
  border: 1px solid #ddd;
  color: #fff !important;
  display: flex;
  height: 32px;
  .all-ship {
    height: 100%;
    // background-color: purple;
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    &:hover {
      color: #ddd;
    }
  }
  .filter-ship,
  .single-ship,
  .single-track {
    margin-top: 2px;
    height: 28px;
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #465a3e;
    &:hover {
      color: #2770d4;
    }
    border-left: 1px dashed #465a3e;
  }
  .active {
    color: #2770d4;
    border-bottom: 2px solid #2770d4;
  }
  .notactive {
    color: #465a3e !important;
    border-bottom: 2px solid transparent;
  }
}
.total-ship-pc {
  position: absolute;
  left: 420px;
  top: 4px;
  background-color: #00bfbf;
  color: #fff;
  padding: 5px 2px;
  width: 100px;
  border-radius: 2px;
  text-align: center;
  height: 38px;
  line-height: 20px;
  .total-num {
    font-size: 16px;
    font-weight: bold;
  }
}
.total-ship-mobile {
  position: absolute;
  left: 4px;
  top: 105px;
  background-color: #00bfbf;
  color: #fff;
  padding: 3px;
  width: 100px;
  border-radius: 2px;
  text-align: center;
  height: 38px;
  line-height: 20px;
  z-index: -1;
}
</style>
