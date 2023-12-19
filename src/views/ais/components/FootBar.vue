<template>
  <div class="toolbar">
    <div
      class="filter-ship"
      @click="toggleShow('isFilter')"
      :class="[panelShowMaps.isFilter ? 'active' : 'notactive']"
    >
      <n-icon size="16">
        <Filter />
      </n-icon>
      <span>船舶过滤</span>
    </div>
    <div
      class="single-ship"
      @click="toggleShow('isSingleShip')"
      :class="[panelShowMaps.isSingleShip ? 'active' : 'notactive']"
    >
      <n-icon size="16">
        <Search />
      </n-icon>
      <span>单船检索</span>
    </div>
    <div
      class="single-track"
      @click="toggleShow('isTrack')"
      :class="[panelShowMaps.isTrack ? 'active' : 'notactive']"
    >
      <n-icon size="16">
        <svg class="trace-icon" aria-hidden="true">
          <use xlink:href="#icon-guiji" />
        </svg>
      </n-icon>
      <span>轨迹查询</span>
    </div>
    <div
      class="single-track"
      @click="toggleShow('isDailyStatistics')"
      :class="[panelShowMaps.isDailyStatistics ? 'active' : 'notactive']"
    >
      <n-icon size="16">
        <svg class="trace-icon" aria-hidden="true">
          <use xlink:href="#icon-tongji" />
        </svg>
      </n-icon>
      <span>每日统计</span>
    </div>
  </div>
  <div :class="isLargeDisplay ? 'total-ship-pc' : 'total-ship-mobile'" v-if="!!totalShip">
    <span>当前船舶总数</span>
    <p class="total-num">{{ totalShip }}</p>
  </div>
  <!-- 船舶过滤面板 -->
  <n-collapse-transition v-show="panelShowMaps.isFilter">
    <FilterTabs />
  </n-collapse-transition>
  <!-- 单船检索面板 -->
  <n-collapse-transition v-show="panelShowMaps.isSingleShip">
    <SingleShipSearch />
  </n-collapse-transition>
  <!-- 轨迹查询面板 -->
  <n-collapse-transition v-if="panelShowMaps.isTrack">
    <TrackSearch />
  </n-collapse-transition>
  <!-- 每日统计面板 -->
  <n-collapse-transition v-if="panelShowMaps.isDailyStatistics">
    <DailyStatistics />
  </n-collapse-transition>
</template>

<script lang="ts" setup>
import { computed, onBeforeMount, onBeforeUnmount, reactive, ref } from "vue";
import { useStore } from "vuex";
import { NIcon, NCollapseTransition } from "naive-ui";
import { Search } from "@vicons/ionicons5";
import { Filter } from "@vicons/tabler";
import FilterTabs from "./FilterTabs.vue";
import SingleShipSearch from "./SingleShipSearch.vue";
import TrackSearch from "./TrackSearch.vue";
import DailyStatistics from "./DailyStatistics.vue";
import useIsLargeDisplay from "@/hooks/useIsLargeDisplay";
import bus from "@/utils/bus";

const store = useStore();
const totalShip = computed(() => store.state.aisOptions.totalShip);
const { isLargeDisplay } = useIsLargeDisplay();
const panelShowMaps = reactive({
  isFilter: false,
  isSingleShip: false,
  isTrack: false,
  isDailyStatistics: false,
});
const preTag = ref("");
const toggleShow = (tag: string) => {
  handleTrack(tag);
  Object.keys(panelShowMaps).forEach((e) => {
    if (e !== tag) {
      panelShowMaps[e as keyof typeof panelShowMaps] = false;
    }
  });
  preTag.value = tag;
  let openStatus = panelShowMaps[tag as keyof typeof panelShowMaps];
  panelShowMaps[tag as keyof typeof panelShowMaps] = !openStatus;
};
const closePanel = () => {
  if (isLargeDisplay.value) return;
  Object.keys(panelShowMaps).forEach((e) => {
    panelShowMaps[e as keyof typeof panelShowMaps] = false;
  });
};

const handleTrack = (tag: string) => {
  if (preTag.value === tag) return;
  if (tag === "isTrack") {
    bus.$emit("enterTrack", true);
  } else if (tag !== "isTrack" && preTag.value === "isTrack") {
    bus.$emit("enterTrack", false);
  }
};
onBeforeMount(() => {
  bus.$on("closePanel", closePanel);
});
onBeforeUnmount(() => {
  bus.$off("closePanel");
});
</script>
<style lang="scss" scoped>
.toolbar {
  background-color: #fff;
  box-shadow: 0 1px 2px rgba($color: #000000, $alpha: 0.25);
  border: 1px solid #ddd;
  color: #fff !important;
  display: flex;
  height: 32px;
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
    span {
      margin-left: 4px;
    }
  }
  .single-ship,
  .single-track {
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
