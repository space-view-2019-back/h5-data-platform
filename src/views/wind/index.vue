<template>
  <div :class="isLargeDisplay ? 'wind-pc' : 'wind-mobile'">
    <MapCanvas />
    <div class="nav-bar">
      <NavBar />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount } from "vue";
import MapCanvas from "./components/MapCanvas.vue";
import useIsLargeDisplay from "@/hooks/useIsLargeDisplay";
import NavBar from "./components/NavBar.vue";

const { isLargeDisplay } = useIsLargeDisplay();
onBeforeUnmount(() => {});
</script>

<style lang="scss" scoped>
//PC
.wind-pc {
  .nav-bar {
    width: 376px;
    position: absolute;
    left: 7px;
    top: 7px;
    z-index: 9;
  }
}
.wind-mobile {
  .nav-bar {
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
