<template>
  <div :class="isLargeDisplay ? 'ais-pc' : 'ais-mobile'">
    <MapTrack v-if="isEnterTrack" />
    <Map v-else />
    <main-panel class="main-panel" />
  </div>
</template>

<script lang="ts" setup>
import { onMounted, onBeforeUnmount, ref } from "vue";
import { useStore } from "vuex";
// import Map from "@/components/Map.vue";
import Map from "@/components/Map.vue";
import MapTrack from "@/components/MapTrack.vue";
import useIsLargeDisplay from "@/hooks/useIsLargeDisplay";
import MainPanel from "./components/MainPanel.vue";
import bus from "@/utils/bus.js";

const { isLargeDisplay } = useIsLargeDisplay();
const store = useStore();
onBeforeUnmount(() => {
  store.dispatch("aisOptions/clearAisLayer");
  bus.$off("enterTrack");
});

const isEnterTrack = ref(false);
onMounted(() => {
  bus.$on("enterTrack", (index) => {
    store.dispatch("aisOptions/clearAisLayer");
    isEnterTrack.value = index as boolean;
  });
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
