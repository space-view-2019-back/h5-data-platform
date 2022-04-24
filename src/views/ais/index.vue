<template>
  <div :class="isLargeDisplay ? 'ais-pc' : 'ais-mobile'">
    <Map />
    <main-panel class="main-panel" />
  </div>
</template>

<script lang="ts" setup>
import { computed, onBeforeMount, onBeforeUnmount } from "vue";
import { useStore } from "vuex";
// import Map from "@/components/Map.vue";
import Map from "@/components/Map.vue";
import useIsLargeDisplay from "@/hooks/useIsLargeDisplay";
import MainPanel from "./components/MainPanel.vue";

const { isLargeDisplay } = useIsLargeDisplay();
const store = useStore();
onBeforeUnmount(() => {
  store.dispatch("aisOptions/clearAisLayer");
});
</script>

<style lang="scss" scoped>
//PC
.ais-pc {
  .main-panel {
    position: absolute;
    left: 7px;
    top: 7px;
    z-index: 9;
  }
}
.ais-mobile {
  .main-panel {
    width: 98%;
    margin-left: 1%;
    position: absolute;
    max-width: 420px;
    min-width: 270px;
    left: 0;
    top: 4px;
    z-index: 9;
  }
}
</style>
