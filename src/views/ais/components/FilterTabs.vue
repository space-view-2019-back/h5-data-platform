<template>
  <n-tabs default-value="region" justify-content="space-evenly" type="line" animated>
    <n-tab-pane name="region" tab="区域检索" display-directive="show">
      <RegionShip />
    </n-tab-pane>
    <n-tab-pane name="type" tab="分类显示" display-directive="show">
      <FilterShip />
    </n-tab-pane>
  </n-tabs>
</template>

<script lang="ts" setup>
import { NTabs, NTabPane } from "naive-ui";
import FilterShip from "./FilterShip.vue";
import RegionShip from "./RegionShip.vue";
</script>

<style lang="scss" scoped>
.n-tabs {
  background-color: #fff;
}
.n-tab-pane {
  padding: 0;
}
</style>
