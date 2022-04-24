<template>
  <div class="footbar">
    <div
      class="filter"
      @click="isFilter"
      :class="[isFilterPanel ? 'active' : 'notactive']"
    >
      <n-icon size="18">
        <Filter />
      </n-icon>
      <span class="filter-title">查询条件</span>
    </div>
    <div
      class="interest-area"
      @click="isIntArea"
      :class="[isDrawPanel ? 'active' : 'notactive']"
    >
      <n-icon size="22">
        <draw-polygon />
      </n-icon>
      <span class="interest-area-title">选择区域</span>
    </div>
  </div>
  <!-- 选择区域面板 -->
  <n-collapse-transition class="drawpanel" v-show="isDrawPanel">
    <DrawPanel />
  </n-collapse-transition>
  <!-- 过滤查询面板 -->
  <n-collapse-transition class="filterpanel" v-show="isFilterPanel">
    <FilterPanel />
  </n-collapse-transition>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import { useStore } from "vuex";
import { NIcon, NCollapseTransition } from "naive-ui";
import { DrawPolygon, Filter } from "@vicons/fa";
import DrawPanel from "./DrawPanel.vue";
import FilterPanel from "./FilterPanel.vue";

const store = useStore();
const isDrawPanel = computed(() => store.state.mapOptions.isDrawPanel);
const isFilterPanel = computed(() => store.state.mapOptions.isFilterPanel);
//选择区域
const isIntArea = () => {
  store.commit("mapOptions/showFilterPanelOrNot", false);
  store.commit("mapOptions/showDrawPanelOrNot", !isDrawPanel.value);
};
//过滤条件
const isFilter = () => {
  store.commit("mapOptions/showDrawPanelOrNot", false);
  store.commit("mapOptions/showFilterPanelOrNot", !isFilterPanel.value);
};
</script>

<style lang="scss" scoped>
.footbar {
  color: #fff !important;
  display: flex;
  height: 45px;
  .interest-area {
    height: 100%;
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    &:hover {
      color: #ddd;
    }
    .interest-area-title {
      margin: 2px 0 0 5px;
    }
  }
  .filter {
    height: 100%;
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    &:hover {
      color: #ddd;
    }
    .filter-title {
      margin: 2px 0 0 5px;
    }
  }
  .active {
    border-bottom: 2px solid orange;
  }
  .notactive {
    border-bottom: 2px solid transparent;
  }
}

.drawpanel {
  background-color: #fff;
  // padding: 10px 0 0 0;
}
</style>
