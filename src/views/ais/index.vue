<template>
  <div :class="isLargeDisplay ? 'search-pc' : 'search-mobile'">
    <MapCanvas />
    <main-panel class="main-panel" />
  </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount } from "vue";
import { useStore } from 'vuex'
import MapCanvas from "@/components/MapCanvas.vue";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';
import MainPanel from "./components/MainPanel.vue";

const { isLargeDisplay } = useIsLargeDisplay();
const store = useStore()
onBeforeUnmount(() => {
  store.dispatch('aisOptions/clearAisLayer')
})
</script>

<style lang="scss" scoped>
//PC
.search-pc {
  .main-panel {
    position: absolute;
    left: 7px;
    top: 7px;
    z-index: 9;
  }
}
.search-mobile {
  .main-panel {
    position: absolute;
    width: 100%;
    max-width: 420px;
    min-width: 270px;
    left: 0;
    top: 0;
    z-index: 9;
  }
}
</style>
